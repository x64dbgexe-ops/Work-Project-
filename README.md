# Monster Reservations Group VBA Dashboard

Static web dashboard for destination research, guest tools, and objections coaching.

## Deploy to GitHub + Cloudflare Pages

1. Create a new GitHub repository and push this folder.
2. In [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository and use these build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (project root)
4. Deploy. Your site will be live at `https://<project>.pages.dev`.

### After deploy

- **Login:** `/` or `/index.html` (sign-in page)
- **Dashboard:** `/dashboard.html` or `/dashboard`
- Auth is client-side only (`sessionStorage`); closing the browser tab ends the session.

### Optional: Google driving routes

1. Copy `routing-config.local.js.example` → `routing-config.local.js`
2. Add your Google Maps Platform API key (Routes API enabled)
3. Restrict the key to your Cloudflare domain in Google Cloud Console
4. Commit `routing-config.local.js` only if you accept the key being public (referrer-restricted keys are the safe approach)

Without a key, drive times use the free Valhalla/OpenStreetMap fallback.

### Local development

```bash
npm start
```

Opens at `http://localhost:3000/dashboard.html`. The local server redirects `/` to the dashboard; Cloudflare serves the login page at `/` instead.

### Pre-deploy check

```bash
npm run check
```

Verifies that all images, scripts, and styles referenced by the site exist locally.

## Required assets

Make sure these image files are committed to Git (filenames are case-sensitive on Cloudflare):

- `Monster Reservations Logo.png`
- `favicon.png`
- Location banner images referenced in `dashboard.js`
