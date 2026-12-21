# Smart Transit — Kigali Hub

Next.js App Router conversion of the supplied prototype. Includes 32 route choices, responsive Kinyarwanda UI, local demo and optional Firebase admin updates. Passenger reports are local only; cloud writes require an admin custom claim. This is a starter, not a verified live transit feed.

## Run
Install Node.js 20.9+ and npm, then `npm install` and `npm run dev`. Open http://localhost:3000. `npm run build` builds the production app.

## Firebase
Create a Firebase project, enable Email/Password Authentication and Firestore, and copy `.env.example` to `.env.local` with the web app configuration. Deploy `firestore.rules` to your project. Create an admin user and assign the `admin: true` custom claim using the Firebase Admin SDK in a trusted server environment. Never put service account keys in the browser or Git. Sign in again after setting the claim. Public users can read routes; only admins can write. Configure authorized domains for your deployment. Without configuration, data stays in localStorage on the current browser. Do not enter private information in reports. Add moderation, rate limiting and validated server-side passenger submissions before opening public reporting.

## Deploy
Import this GitHub repository into Vercel, set the four environment variables if using Firebase, and deploy. Alternatively run `npm run build` and `npm start` on a Node host. Test authentication, rules and real-time updates before public launch. No real bus locations or ETAs are supplied by this project.

## SlideMove SEO and Google Search Console
Set NEXT_PUBLIC_SITE_URL to the exact public HTTPS origin of the deployed site, without a trailing slash (for example https://slidemove.vercel.app only if that is your actual domain). Redeploy after changing it. This controls canonical URLs, sitemap.xml and robots.txt. The Google verification HTML file is served from public/ at the site root. In Google Search Console add a URL-prefix property matching the deployed origin, select HTML file verification and verify. Submit /sitemap.xml under Sitemaps. Inspect the homepage and important route URLs and request indexing. Verification and indexing are separate; indexing is not guaranteed. Use DNS verification instead for a Domain property. Test the production build and public URLs before submitting. Keep route information accurate; do not present demo data as live.
