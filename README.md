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

## Analytics (Google Analytics 4)

Measurement ID: **G-EJMHXW5GR3**

All analytics settings live in one place: [`src/config/analytics.ts`](src/config/analytics.ts). To change the GA4 property later, update `VITE_GA4_MEASUREMENT_ID` in:

- [`.env.production`](.env.production) — used for GitHub Pages builds
- [`.env`](.env) — optional, for local dev (copy from `.env.example`)
- [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) — CI build env var

### What gets tracked

| Event | When | Key parameters |
|---|---|---|
| `page_view` | Every visit (automatic via gtag config) | Standard GA4 traffic metrics |
| `business_click` | User clicks a business card | `business_id`, `business_name`, `link_type`, plus `link_url` or `phone` |

Each card is tracked separately via its `id` in `public/businesses.json`. When you add or rename businesses in JSON, analytics follows automatically — no code changes needed.

### View reports in GA4

1. **Site traffic:** Reports → **Acquisition** or **Realtime**
2. **All card clicks:** Reports → **Engagement** → **Events** → `business_click`
3. **Per-card breakdown:** Explore → create a report with event `business_click`, dimension `business_id` (register as a custom dimension in GA4 Admin first for easier filtering)

To register custom dimensions in GA4 Admin → **Custom definitions**, add:

- `business_id` (Event scope)
- `business_name` (Event scope)
- `link_type` (Event scope)
