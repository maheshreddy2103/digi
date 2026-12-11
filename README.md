# Scrapify Ecotech website
Setup: `npm install` then `npm run dev` (build: `npm run build`, output in `dist/`).
1. Edit company details in `src/config.js` (WhatsApp number, email, address, social links).
2. Edit services, projects and process in `src/data.js`. Replace all [bracketed] placeholders.
3. Copy `.env.example` to `.env`. Set `VITE_GA_ID` and `VITE_GTM_ID` for analytics. Events `enquiry_submit` and `whatsapp_click` are pushed to `dataLayer`.
4. Forms: set `VITE_FORM_ENDPOINT` to an API that accepts JSON POST (later: Node.js + Express + MongoDB). Until then the form opens a pre-filled email; it does not store submissions.
5. Replace `example.com` in `public/sitemap.xml`, `public/robots.txt` and `index.html`. Add `public/og-image.png`.
6. Ads: send traffic to `/lp/<service-slug>` (e.g. `/lp/digital-marketing`).
7. SEO note: this is a client-rendered SPA. For best search indexing, add prerendering (e.g. vite-plugin-prerender) or move to a framework with SSR. Host with a rewrite of all paths to `index.html`.
