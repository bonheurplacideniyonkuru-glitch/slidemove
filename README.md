# Smart Transit — Kigali Hub

Next.js App Router conversion of the supplied prototype. Includes 32 route choices, responsive Kinyarwanda UI, local demo and optional Firebase admin updates. Passenger reports are local only; cloud writes require an admin custom claim. This is a starter, not a verified live transit feed.

## Run
Install Node.js 20.9+ and npm, then `npm install` and `npm run dev`. Open http://localhost:3000. `npm run build` builds the production app.

## Firebase
Create a Firebase project, enable Email/Password Authentication and Firestore, and copy `.env.example` to `.env.local` with the web app configuration. Deploy `firestore.rules` to your project. Create an admin user and assign the `admin: true` custom claim using the Firebase Admin SDK in a trusted server environment. Never put service account keys in the browser or Git. Sign in again after setting the claim. Public users can read routes; only admins can write. Configure authorized domains for your deployment. Without configuration, data stays in localStorage on the current browser. Do not enter private information in reports. Add moderation, rate limiting and validated server-side passenger submissions before opening public reporting.

## Deploy
Import this GitHub repository into Vercel, set the four environment variables if using Firebase, and deploy. Alternatively run `npm run build` and `npm start` on a Node host. Test authentication, rules and real-time updates before public launch. No real bus locations or ETAs are supplied by this project.
