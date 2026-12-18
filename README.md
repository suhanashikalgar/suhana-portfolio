# Suhana Shikalgar — Portfolio

A premium dark creative-engineering portfolio built with Next.js, React, TypeScript, Tailwind CSS with custom design-system CSS, Framer Motion and React Three Fiber. The hero features an interactive 3D orb.

## 1. Before publishing: personalize these details

Review the project links in `components/Portfolio.tsx`: the project links currently point to your GitHub profile as safe placeholders. Replace each with the exact repository URL and add live demo links when available.

Add your latest resume as `public/Suhana-Shikalgar-Resume.pdf` and add a Resume link/button if desired. Only publish verified project metrics and claims. Confirm the internship dates and certification names before launch.

## 2. Run locally

Install Node.js 20.9 or newer, then in this folder run:

```bash
npm install
npm run dev
```

Open http://localhost:3000. To verify a production build:

```bash
npm run build
npm run start
```

## 3. Publish to GitHub (your account owns the source)

Create a new **public** repository in your own GitHub account, for example `suhana-portfolio`. Do not initialize it with a README (this folder already has one). In a terminal opened inside this folder:

```bash
git init
git add .
git commit -m "Build professional portfolio website"
git branch -M main
git remote add origin https://github.com/suhanashikalgar/suhana-portfolio.git
git push -u origin main
```

If Git says the remote already contains work, create an empty repository or pull and merge its existing files before pushing. Never publish passwords, API keys, private documents or personal identifiers.

## 4. Deploy with Vercel

1. Sign in to https://vercel.com using your own account (GitHub sign-in is convenient).
2. Choose **Add New → Project** and import `suhana-portfolio`.
3. Keep the detected framework as **Next.js**. No environment variables are required for this version.
4. Select **Deploy**. Vercel builds and publishes the site.
5. Every push to `main` will trigger a new production deployment. Preview deployments are created for other branches and pull requests.

## 5. Connect a custom domain you own

1. Purchase a domain from a registrar you control (for example, `suhanashikalgar.com`, only if available).
2. In Vercel, open the project → **Settings → Domains** and add the exact domain.
3. Follow the DNS records Vercel displays. Add those records at your registrar; do not copy generic DNS values from an unrelated tutorial.
4. Wait for verification and HTTPS certificate provisioning. Set the preferred canonical domain in Vercel.
5. Keep the registrar login, GitHub account and Vercel account under your control. Enable two-factor authentication.

Domain registration is a separate purchase and renewal. Vercel plan limits and terms can change; check current pricing before relying on a free tier for commercial client work.

## 6. Important pre-launch checklist

- [ ] Confirm `suhanashikalgar2@gmail.com` is the email address you want publicly displayed.
- [ ] Replace placeholder project URLs with the exact repositories.
- [ ] Confirm every project description accurately reflects your contribution and current implementation status.
- [ ] Add a real resume PDF to `public/` and link it from the UI.
- [ ] Add project screenshots or real demo URLs if available.
- [ ] Test on a phone, tablet and desktop.
- [ ] Test every email, GitHub and LinkedIn link.
- [ ] Check the production build with `npm run build`.
- [ ] Connect your own domain and enable 2FA on all owner accounts.

## Notes

- The 3D orb uses WebGL. A fallback is shown while the scene loads; users who prefer reduced motion receive a less animated experience.
- Contact currently uses a `mailto:` link, so it opens the visitor's email application. A server-backed contact form can be added later with a provider such as Resend or Formspree.
- No personal email address, resume, project repository URL or live demo URL was invented. Replace the marked placeholders before sharing the site with recruiters.
