/**
 * Optional Google sign-in + Firestore sync. Loaded lazily so the app stays small and fully works without it.
 * Progress lives at users/{uid}/progress/main; on sign-in, local and remote are merged (nothing is lost).
 */
import { firebaseConfig } from '../config';
import { progressStore, type ProgressData } from '../store/progress';
import { mergeProgress } from './merge';

type Fb = {
  auth: import('firebase/auth').Auth;
  db: import('firebase/firestore').Firestore;
  authMod: typeof import('firebase/auth');
  fsMod: typeof import('firebase/firestore');
};
let fbPromise: Promise<Fb> | null = null;

async function fb(): Promise<Fb> {
  if (!firebaseConfig) throw new Error('Sync is not configured');
  return (fbPromise ??= (async () => {
    const [{ initializeApp }, authMod, fsMod] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
    const app = initializeApp(firebaseConfig!);
    const auth = authMod.getAuth(app);
    await authMod.setPersistence(auth, authMod.browserLocalPersistence);
    const db = fsMod.getFirestore(app);
    return { auth, db, authMod, fsMod };
  })());
}

export type SyncState = { status: 'off' | 'signed-out' | 'syncing' | 'synced' | 'error'; email?: string; lastSync?: string; error?: string };
let state: SyncState = { status: firebaseConfig ? 'signed-out' : 'off' };
const listeners = new Set<(s: SyncState) => void>();
const setState = (s: Partial<SyncState>) => { state = { ...state, ...s }; listeners.forEach((l) => l(state)); };
export const getSyncState = () => state;
export const onSyncState = (fn: (s: SyncState) => void) => { listeners.add(fn); return () => listeners.delete(fn); };

export async function getIdToken(): Promise<string | null> {
  if (!firebaseConfig) return null;
  const { auth } = await fb();
  return auth.currentUser ? auth.currentUser.getIdToken() : null;
}

let pushTimer: ReturnType<typeof setTimeout> | null = null;
let unsubStore: (() => void) | null = null;
let visibilityHooked = false;

async function pullAndMerge(uid: string) {
  const { db, fsMod } = await fb();
  setState({ status: 'syncing' });
  const ref = fsMod.doc(db, 'users', uid, 'progress', 'main');
  const snap = await fsMod.getDoc(ref);
  const remote = snap.exists() ? (snap.data().data as ProgressData) : null;
  const local = progressStore.getState().data;
  const merged = remote ? mergeProgress(local, remote) : local;
  progressStore.getState().replaceData(merged);
  await fsMod.setDoc(ref, { data: merged, updatedAt: fsMod.serverTimestamp() });
  setState({ status: 'synced', lastSync: new Date().toISOString() });
}

function schedulePush(uid: string) {
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(async () => {
    try {
      const { db, fsMod } = await fb();
      setState({ status: 'syncing' });
      await fsMod.setDoc(fsMod.doc(db, 'users', uid, 'progress', 'main'), { data: progressStore.getState().data, updatedAt: fsMod.serverTimestamp() });
      setState({ status: 'synced', lastSync: new Date().toISOString() });
    } catch (e) {
      setState({ status: 'error', error: (e as Error).message });
    }
  }, 4000);
}

/** Call once at startup: restores a previous sign-in and keeps the cloud copy up to date. */
export async function startSync() {
  if (!firebaseConfig) return;
  try {
    const { auth, authMod } = await fb();
    await authMod.getRedirectResult(auth).catch(() => null);
    authMod.onAuthStateChanged(auth, async (user) => {
      unsubStore?.();
      unsubStore = null;
      if (!user) { setState({ status: 'signed-out', email: undefined }); return; }
      setState({ email: user.email ?? undefined });
      try {
        await pullAndMerge(user.uid);
        unsubStore = progressStore.subscribe((s, prev) => { if (s.data !== prev.data) schedulePush(user.uid); });
        if (!visibilityHooked) {
          visibilityHooked = true;
          document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && auth.currentUser) void pullAndMerge(auth.currentUser.uid).catch(() => {}); });
        }
      } catch (e) {
        setState({ status: 'error', error: (e as Error).message });
      }
    });
  } catch (e) {
    setState({ status: 'error', error: (e as Error).message });
  }
}

export async function signIn() {
  const { auth, authMod } = await fb();
  const provider = new authMod.GoogleAuthProvider();
  try {
    await authMod.signInWithPopup(auth, provider);
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    if (code.includes('popup')) await authMod.signInWithRedirect(auth, provider);
    else throw e;
  }
}

export async function signOut() {
  const { auth, authMod } = await fb();
  await authMod.signOut(auth);
}
