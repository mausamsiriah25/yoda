# YODA — Complete Step-by-Step Deployment Guide

This guide walks you through deploying **YODA** from your Windows 11 PowerShell workspace to **GitHub (private repo)**, **Supabase (database & auth)**, **Vercel (hosting)**, and **Cloudflare (custom domain & DNS when purchased)**.

> **Important Security Rule:** Never commit `.env.local` or paste your `SUPABASE_SERVICE_ROLE_KEY` or database password into GitHub, browser code, or public files.

---

## Phase 1 — GitHub Private Repository (`yoda`)

### 1.1 Create a Private Repository on GitHub
1. Go to [https://github.com](https://github.com) and sign in (or click **Sign up** to create a free account).
2. Click the **`+`** icon in the top-right corner &rarr; **New repository**.
3. **Repository name:** `yoda`
4. **Visibility:** Select **Private**.
5. **Do NOT** check "Add a README file", ".gitignore", or "Choose a license" (your local folder already has them).
6. Click **Create repository**.
7. Copy the HTTPS URL shown on the next page (example: `https://github.com/YOUR_USERNAME/yoda.git`).

### 1.2 Initialize Git Locally and Push
Open PowerShell in `C:\Users\aman\Desktop\yoda` and run:

```powershell
cd C:\Users\aman\Desktop\yoda
git init -b main
git status
```

Verify `git status` shows **only** YODA files (`Games/`, `src/`, `public/`, `package.json`, etc.) and does **not** show `node_modules/`, `.next/`, or `.env.local`.

Then stage, commit, and push:

```powershell
git add .
git commit -m "Initial commit: YODA gaming platform with 6 games"
git remote add origin https://github.com/YOUR_USERNAME/yoda.git
git push -u origin main
```

*(If Git asks you to sign in, complete the browser sign-in prompt from Git Credential Manager.)*

**Success check:** Refresh your `yoda` repository page on GitHub and confirm `Games/`, `src/`, `public/`, `package.json`, and `supabase/schema.sql` are visible.

---

## Phase 2 — Supabase Production Database Setup

### 2.1 Create the Supabase Project
1. Go to [https://supabase.com](https://supabase.com) &rarr; **Start your project** &rarr; sign in with GitHub.
2. Create an Organization (e.g., `YODA`) if prompted.
3. Click **New project**:
   - **Name:** `yoda-prod`
   - **Database Password:** Generate a strong password and store it in a password manager.
   - **Region:** Pick the region closest to your primary players (e.g., `Mumbai (ap-south-1)` for India).
4. Click **Create new project** and wait ~1–2 minutes until the dashboard is ready.

### 2.2 Apply the Database Schema
1. In the left sidebar, click **SQL Editor** &rarr; **New query**.
2. Open `supabase/schema.sql` from your local project, copy its entire contents, and paste it into the SQL Editor.
3. Click **Run** (or `Ctrl + Enter`).
4. **Success check:** Go to **Table Editor** in the left sidebar and verify these 6 tables exist with **RLS enabled**:
   - `profiles`
   - `game_scores`
   - `game_progress`
   - `achievements`
   - `cookie_preferences`
   - `feedback_submissions`

### 2.3 Collect Your Supabase Keys
1. In the left sidebar, click **Project Settings** (gear icon) &rarr; **API**.
2. Copy and save:
   - **Project URL** &rarr; used for `NEXT_PUBLIC_SUPABASE_URL`
   - **`anon` `public` key** (or Publishable key) &rarr; used for `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **`service_role` `secret` key** &rarr; used ONLY for `SUPABASE_SERVICE_ROLE_KEY` (server-only; never prefix with `NEXT_PUBLIC_`).

---

## Phase 3 — Supabase Authentication Setup

1. In Supabase left sidebar, click **Authentication** &rarr; **URL Configuration**.
2. Set **Site URL** to:
   - During initial Vercel testing: `https://YOUR-VERCEL-APP.vercel.app`
   - After custom domain setup: `https://yourdomain.com`
3. Under **Redirect URLs**, click **Add URL** and add:
   - `http://localhost:3000/**` (keeps local development working)
   - `https://YOUR-VERCEL-APP.vercel.app/**`
   - `https://*-YOUR-VERCEL-TEAM.vercel.app/**` (for Vercel preview deployments)
4. Click **Save**.
5. Go to **Authentication** &rarr; **Providers** &rarr; **Email** and confirm **Confirm email** is enabled.

---

## Phase 4 & 5 — Vercel Deployment & Environment Variables

### 4.1 Import Repository in Vercel
1. Go to [https://vercel.com](https://vercel.com) &rarr; **Sign Up** / **Log In** &rarr; **Continue with GitHub**.
2. Click **Add New...** &rarr; **Project**.
3. Select your private `yoda` repository and click **Import**.
4. Verify project settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Install Command:** `npm install` (default)
   - **Build Command:** `npm run build` (default)

### 4.2 Configure Environment Variables (Before Deploying)
Expand **Environment Variables** and add:

| Variable | Visibility | Value | Environments |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | `https://YOUR-VERCEL-APP.vercel.app` (update after first deploy or custom domain) | Production, Preview |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Your Supabase Project URL | Production, Preview |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Your Supabase `anon` public key | Production, Preview |
| `SUPABASE_SERVICE_ROLE_KEY` | **Private (Server-only)** | Your Supabase `service_role` secret | Production, Preview |

> **Note:** Whenever you change environment variables in Vercel (**Project &rarr; Settings &rarr; Environment Variables**), you must trigger a **Redeploy** (**Deployments &rarr; `...` &rarr; Redeploy**) for changes to take effect.

5. Click **Deploy** and watch the build logs.
6. Once complete, click **Visit** to open your live `https://*.vercel.app` URL.
7. Update `NEXT_PUBLIC_SITE_URL` in Vercel and **Site URL** in Supabase Auth to match your actual `.vercel.app` URL, then **Redeploy** once.

---

## Phase 6 — Cloudflare & Custom Domain (When Purchased)

1. Purchase your domain from a registrar (e.g., Cloudflare Registrar, Porkbun, Namecheap).
2. Create a free account at [https://dash.cloudflare.com](https://dash.cloudflare.com) &rarr; **Add a domain**.
3. Cloudflare will display two **Nameservers**. Copy them and replace the default nameservers at your domain registrar. Wait for DNS propagation (usually 15 minutes to a few hours).
4. In **Vercel** &rarr; **Project Settings &rarr; Domains** &rarr; **Add**:
   - Add `yourdomain.com` and `www.yourdomain.com` (choose one as primary with automatic redirect).
5. Vercel will show the exact DNS records to add (typically an `A` record for `@` and a `CNAME` for `www`).
6. Enter those exact records in **Cloudflare &rarr; DNS &rarr; Records**:
   - **Important:** When adding Vercel verification/SSL records, set Proxy status to **DNS only (grey cloud)** first so Vercel can issue the SSL certificate cleanly. Once SSL shows **Active** in Vercel, you may keep DNS-only or enable Cloudflare proxy if desired (using **Full (strict)** SSL mode in Cloudflare).

---

## Phase 7 — SEO Production Configuration

1. Update `NEXT_PUBLIC_SITE_URL` in Vercel to your final `https://yourdomain.com` and **Redeploy**.
2. Verify live endpoints:
   - `https://yourdomain.com/sitemap.xml`
   - `https://yourdomain.com/robots.txt`
3. **Google Search Console:** Add your domain property at [https://search.google.com/search-console](https://search.google.com/search-console), verify via DNS TXT record in Cloudflare (or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), and submit `sitemap.xml`.
4. **Bing Webmaster Tools:** Add your site at [https://www.bing.com/webmasters](https://www.bing.com/webmasters) and submit `sitemap.xml`.

---

## Phase 8 — Production Verification Checklist

- [ ] Homepage (`/`) loads with YODA mascot, featured games, and no console errors
- [ ] Games library (`/games`) search & category filters work
- [ ] All 6 games play cleanly on desktop and mobile:
  - `/games/2048`
  - `/games/arrow-escape`
  - `/games/happy-glass`
  - `/games/last-fighter`
  - `/games/minesweeper`
  - `/games/snake`
- [ ] Sign up, email verification, login, logout, and password reset work on `/auth`
- [ ] Feedback form (`/feedback`) submits to Supabase `feedback_submissions`
- [ ] Cookie banner & footer **Cookie Settings** modal work
- [ ] `/blog` and all 5 articles load with proper metadata
- [ ] `/terms`, `/privacy`, `/cookies`, `/sitemap.xml`, and `/robots.txt` load cleanly

---

## Phase 9 — Maintenance & Future Updates

1. **Local:** Edit code in `C:\Users\aman\Desktop\yoda` and test with `npm run dev` and `npm run build`.
2. **Preview:** Create a branch (`git checkout -b feature/my-update`), push to GitHub, and test the automatic **Vercel Preview URL**.
3. **Production:** Merge into `main` (`git push origin main`)—Vercel automatically builds and deploys to production.
4. **Rollback:** In Vercel &rarr; **Deployments**, click `...` on any previous healthy deployment &rarr; **Instant Rollback**.
