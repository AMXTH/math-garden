# Setting up Math Garden

The app works offline, with no accounts, the moment it's built. These steps give it a **permanent home on the web** (so it installs on your phone), **sync** (so progress survives a lost phone), and the optional **AI tutor**.

Do them in order. Everything can be done from a browser; no software to install.

---

## 1. Firebase project (home + sync) — about 10 minutes, free

1. Go to **console.firebase.google.com** → **Add project**. Name it (e.g. `math-garden`). Google Analytics: off.
2. **Build → Authentication → Get started → Google → Enable.** Choose your support email. Save.
3. **Build → Firestore Database → Create database** → *Production mode* → pick a location near you.
   Then open the **Rules** tab, paste the contents of [`firestore.rules`](../firestore.rules), and **Publish**.
4. **Project settings (gear) → General → Your apps → Web (`</>`)**. Nickname `math-garden`, tick **Also set up Firebase Hosting**, register.
   You'll see a `firebaseConfig` block. Keep that tab open — you need `apiKey`, `authDomain`, `projectId`, `appId`.
5. **Project settings → Service accounts → Generate new private key.** A JSON file downloads. Treat it like a password.

## 2. Tell GitHub how to deploy — about 5 minutes

The project's public web config (step 1.4) is already saved in `.env.production` (project `math-garden-772bc`).
Only the deploy key is secret. In your GitHub repo **AMXTH/math-garden → Settings → Secrets and variables → Actions → New repository secret**, add:

| Secret name | Value |
|---|---|
| `FIREBASE_SERVICE_ACCOUNT` | the **entire contents** of the JSON file from step 1.5 |

Then **Actions → Test & deploy → Run workflow**. When it goes green, your app lives at
**`https://math-garden-772bc.web.app`** — that address is its permanent home.

## 3. Install on your Galaxy

1. Open `https://<projectId>.web.app` in **Chrome** on your phone.
2. Chrome menu (⋮) → **Add to Home screen → Install**.
3. Open it from the home screen. **More → Settings → Sign in with Google.**

Always use this installed app (or that exact address). Progress is stored per web address, and sync keeps a copy in your Firebase project.

## 4. The Worker: AI tutor, notes discussion, and notes → GitHub (about 20 minutes)

One small Cloudflare Worker powers three things:
- the **AI tutor** (explanations as a picture, a story, or plain words);
- **"Discuss with Claude"** on your notes;
- **filing notes to GitHub** as issues, so the builder picks them up each session.

It holds two secrets (your Anthropic key and a GitHub token) so neither ever ships inside the app. It only answers requests signed in as **your** Google account, accepts only the app's own request types, and stops after `DAILY_LIMIT` AI requests per day.

**You need**
1. **An Anthropic API key**: console.anthropic.com → API Keys. **Set a monthly spend limit** too (Settings → Limits, e.g. $5–10).
2. **A GitHub token**, limited to filing issues:
   - Go to github.com → Settings → Developer settings → Fine-grained tokens → **Generate new token**.
   - Repository access: **Only select repositories → math-garden**.
   - Permissions: **Issues: Read and write**. Nothing else.
3. **Your Firebase user id**: Firebase console → Security → Authentication → Users → copy the *User UID* of your account (sign in to the app once first).
4. **A free Cloudflare account**: dash.cloudflare.com.

**Deploy it** (from the `worker/` folder, on any computer with Node 18+):
```bash
npm install
npx wrangler login
npx wrangler kv namespace create USAGE
```
- Paste the printed id into `worker/wrangler.toml`.
- Set `ALLOWED_UID` to your user id. (The project id, app address and repo are already filled in.)

```bash
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put GITHUB_TOKEN
npx wrangler deploy
```

**Connect the app.**
1. Copy the Worker URL that the deploy prints.
2. In GitHub → **Settings → Secrets and variables → Actions → Variables**, add `VITE_AI_PROXY_URL` with that URL.
3. Re-run **Test & deploy**.

Notes you wrote earlier file themselves to GitHub the next time you open the app.

## Backups

**More → Settings → Export** downloads your whole progress as a JSON file at any time. **Import** restores it (on any device, any address).

## Working on the app

```bash
npm install
npm run dev          # local dev server
npx vitest run       # unit + content tests
npx playwright test  # browser tests at phone size
```

Content lives in `src/content/lessons/<course>/*.ts`. The test `src/content/validate.test.ts` checks every lesson: answers, hints, widgets, art and vocabulary rules.
