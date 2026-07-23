# Business Directory

Mobile-first landing page for a local business directory. Business cards are driven by [`public/businesses.json`](public/businesses.json) — update that file and redeploy to change listings without touching React code.

Live site: [https://tuman21.github.io/businessdirectory/](https://tuman21.github.io/businessdirectory/)

Repository: [https://github.com/Tuman21/businessdirectory](https://github.com/Tuman21/businessdirectory)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173/businessdirectory/](http://localhost:5173/businessdirectory/) (note the `/businessdirectory/` base path used for GitHub Pages).

Optional analytics: copy `.env.example` to `.env` and set `VITE_GA4_MEASUREMENT_ID`.

## Deploy with GitHub Pages

This repo is configured for GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).

### First-time setup

1. Push this project to [https://github.com/Tuman21/businessdirectory.git](https://github.com/Tuman21/businessdirectory.git)
2. On GitHub, open **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**
4. Push to `main` (or run the workflow manually under **Actions → Deploy to GitHub Pages → Run workflow**)

After the workflow completes, the site is published at:

**https://tuman21.github.io/businessdirectory/**

### Updating the site

1. Edit `public/businesses.json` and/or images in `public/images/`
2. Commit and push to `main`
3. GitHub Actions rebuilds and redeploys automatically

### Updating businesses (no code changes)

Edit [`public/businesses.json`](public/businesses.json):

```json
{
  "businesses": [
    {
      "id": "unique-id",
      "name": "Business Name",
      "imageUrl": "/images/your-image.jpg",
      "link": "https://example.com",
      "type": "website"
    },
    {
      "id": "phone-business",
      "name": "Phone Business",
      "imageUrl": "/images/phone-business.jpg",
      "phone": "+1-555-0000",
      "type": "phone"
    }
  ]
}
```

Add matching images under `public/images/`, then push to `main`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |

## Analytics

Set `VITE_GA4_MEASUREMENT_ID` in a local `.env` file or as a GitHub Actions repository secret if you want GA4 in production builds. When unset, click tracking is a no-op.
