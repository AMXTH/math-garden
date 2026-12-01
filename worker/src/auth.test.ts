// @vitest-environment node
import { verifyFirebaseToken } from './auth';

const enc = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');

async function setup() {
  const pair = (await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ keys: [jwk] }), { headers: { 'cache-control': 'max-age=60' } })));
  const sign = async (payload: object, kid = 'k1') => {
    const head = enc({ alg: 'RS256', kid });
    const body = enc(payload);
    const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, new TextEncoder().encode(`${head}.${body}`));
    return `${head}.${body}.${Buffer.from(sig).toString('base64url')}`;
  };
  return sign;
}

const now = 1_800_000_000;
const good = { aud: 'proj', iss: 'https://securetoken.google.com/proj', sub: 'user-1', iat: now - 10, exp: now + 3600 };

test('accepts a valid token and returns the uid', async () => {
  const sign = await setup();
  expect(await verifyFirebaseToken(await sign(good), 'proj', now)).toBe('user-1');
});
test('rejects wrong audience, expired, tampered, and unknown keys', async () => {
  const sign = await setup();
  expect(await verifyFirebaseToken(await sign({ ...good, aud: 'other' }), 'proj', now)).toBeNull();
  expect(await verifyFirebaseToken(await sign({ ...good, exp: now - 1 }), 'proj', now)).toBeNull();
  const t = await sign(good);
  const [h, , s] = t.split('.');
  expect(await verifyFirebaseToken(`${h}.${enc({ ...good, sub: 'attacker' })}.${s}`, 'proj', now)).toBeNull();
  expect(await verifyFirebaseToken(await sign(good, 'nope'), 'proj', now)).toBeNull();
  expect(await verifyFirebaseToken('garbage', 'proj', now)).toBeNull();
});
