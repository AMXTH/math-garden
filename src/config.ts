/** Optional services, configured at build time through Vite env vars (see docs/SETUP.md). */
const env = import.meta.env;

export const firebaseConfig = env.VITE_FIREBASE_API_KEY
  ? {
      apiKey: env.VITE_FIREBASE_API_KEY as string,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string,
      projectId: env.VITE_FIREBASE_PROJECT_ID as string,
      appId: env.VITE_FIREBASE_APP_ID as string,
    }
  : null;

export const aiProxyUrl: string | null = ((env.VITE_AI_PROXY_URL as string | undefined) || '').trim() || null;

export const syncConfigured = () => firebaseConfig !== null;
/** The AI tutor needs both the proxy and sign-in (the proxy only serves the signed-in learner). */
export const aiConfigured = () => aiProxyUrl !== null && firebaseConfig !== null;
