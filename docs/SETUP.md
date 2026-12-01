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

## 4. (Optional) The AI tutor — about 15 minutes

The tutor re-explains a step as a picture, a story, or plain words, and dresses up practice problems as word problems. Answers are always computed by the app itself; the AI only explains or re-words, and any wording that changes a number is thrown away.

You need an Anthropic API key (**console.anthropic.com → API Keys**). **Set a monthly spend limit** there (Settings → Limits) — e.g. \$5. At the daily cap of 100 requests, typical use costs a few cents a day.

The key lives in a small Cloudflare Worker (free) so it never ships inside the app:

1. Create a free account at **dash.cloudflare.com**.
2. Find your Firebase **user id**: Firebase console → Authentication → Users → copy the *User UID* of your account (sign in to the app once first).
3. On any computer with Node 18+ (or Cloudflare's online editor), from the `worker/` folder:
   ```bash
   npm install
   npx wrangler login
   npx wrangler kv namespace create USAGE
   ```
   Paste the printed id into `worker/wrangler.toml`, and fill in `FIREBASE_PROJECT_ID`, `ALLOWED_UID`, `ALLOWED_ORIGIN` (`https://<projectId>.web.app`).
   ```bash
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler deploy
   ```
4. Copy the Worker URL it prints. In GitHub → **Settings → Secrets and variables → Actions → Variables** tab, add a variable `VITE_AI_PROXY_URL` with that URL, and re-run the **Test & deploy** workflow.

The Worker only answers requests carrying a valid sign-in token for **your** account, accepts only the app's two request types, and stops after `DAILY_LIMIT` requests per day.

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
