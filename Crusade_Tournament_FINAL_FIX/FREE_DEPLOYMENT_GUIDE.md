# Free Deployment Guide - The Crusade Tournament

Deploy your tournament website to **Vercel (Free)** + **PlanetScale (Free)** with zero cost!

## What You Get (Free Tier)

| Service | Free Tier | Perfect For |
|---------|-----------|------------|
| **Vercel** | 100GB bandwidth/month, unlimited deployments | Your website hosting |
| **PlanetScale** | 5GB storage, 1 billion row reads/month | Tournament database |
| **GitHub** | Unlimited public/private repos | Code storage |

**Total Cost**: $0/month

---

## Step 1: Set Up PlanetScale Database (5 minutes)

### Create PlanetScale Account

1. Go to [PlanetScale.com](https://planetscale.com)
2. Click "Sign up" and use GitHub login (easier)
3. Create a new organization

### Create Your Database

1. Click "Create a database"
2. Name it: `crusade-tournament`
3. Select region closest to you
4. Click "Create database"

### Get Connection String

1. Click your database
2. Click "Connect" button
3. Select "Node.js" from dropdown
4. Copy the connection string (looks like):
   ```
   mysql://user:password@host/crusade-tournament?sslaccept=strict
   ```
5. **Save this somewhere safe** - you'll need it in Step 4

### Create Tables

1. In PlanetScale dashboard, click "Console"
2. Copy all SQL from these files in your project:
   - `drizzle/0001_condemned_unus.sql`
   - `drizzle/0002_luxuriant_midnight.sql`
3. Paste each SQL file into the console and execute
4. You should see tables created: `users`, `tournament_settings`, `teams`, etc.

---

## Step 2: Push Code to GitHub (5 minutes)

### Initialize Git Repository

```bash
cd /path/to/crusade-tournament

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Crusade Tournament website"

# Rename branch to main
git branch -M main
```

### Create GitHub Repository

1. Go to [GitHub.com](https://github.com/new)
2. Name it: `crusade-tournament`
3. Choose "Public" or "Private"
4. Click "Create repository"
5. Copy the commands GitHub shows you

### Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/crusade-tournament.git
git push -u origin main
```

---

## Step 3: Deploy to Vercel (5 minutes)

### Connect Vercel to GitHub

1. Go to [Vercel.com](https://vercel.com)
2. Click "Sign up" and select "Continue with GitHub"
3. Authorize Vercel to access your GitHub account

### Import Your Project

1. Click "New Project"
2. Click "Import Git Repository"
3. Find and select `crusade-tournament`
4. Click "Import"

### Configure Build Settings

The project should auto-detect settings, but verify:
- **Framework**: Vite
- **Build Command**: `pnpm build`
- **Output Directory**: `dist`
- **Install Command**: `pnpm install`

### Add Environment Variables

1. Scroll down to "Environment Variables"
2. Add these variables (click "Add" for each):

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Paste your PlanetScale connection string from Step 1 |
| `JWT_SECRET` | Generate a random string: `openssl rand -base64 32` |
| `VITE_APP_ID` | Ask your Manus account owner |
| `OAUTH_SERVER_URL` | `https://api.manus.im` |
| `VITE_OAUTH_PORTAL_URL` | `https://portal.manus.im` |
| `OWNER_OPEN_ID` | Your Manus owner ID |
| `OWNER_NAME` | Your name |
| `BUILT_IN_FORGE_API_URL` | `https://api.manus.im` |
| `BUILT_IN_FORGE_API_KEY` | Ask your Manus account owner |
| `VITE_FRONTEND_FORGE_API_KEY` | Ask your Manus account owner |
| `VITE_FRONTEND_FORGE_API_URL` | `https://api.manus.im` |

3. Click "Deploy"

### Wait for Deployment

- Vercel will build and deploy your site
- This takes 2-5 minutes
- You'll see a progress indicator
- Once complete, you get a live URL like: `https://crusade-tournament-abc123.vercel.app`

---

## Step 4: Add Admin Email (2 minutes)

### Connect to Database Console

1. Go back to PlanetScale dashboard
2. Click your `crusade-tournament` database
3. Click "Console"

### Add Your Admin Email

Run this SQL command (replace with your email):

```sql
INSERT INTO admin_emails (email, created_at) 
VALUES ('your-email@example.com', NOW());
```

Click "Execute" and you should see "1 row inserted"

---

## Step 5: Test Your Website (5 minutes)

### Visit Your Live Site

1. Go to your Vercel URL (from Step 3)
2. You should see the Crusade Tournament homepage
3. Test these features:

**Public Pages:**
- [ ] Home page loads with countdown timer
- [ ] Players page shows teams
- [ ] Stages page displays tournament stages
- [ ] Rewards page shows prizes
- [ ] Join page has all three buttons

**Admin Panel:**
1. Click "Admin Login" in top right
2. Enter your email address
3. Copy the login token from Vercel logs:
   - Go to Vercel dashboard
   - Click your deployment
   - Click "Logs"
   - Search for "Login token"
   - Copy the token shown
4. Paste token in the login form
5. You should now see the admin dashboard

**Admin Features:**
- [ ] Edit tournament settings
- [ ] Create a test team
- [ ] Add team members
- [ ] Create content blocks
- [ ] Upload images

---

## Step 6: Set Up Custom Domain (Optional, 10 minutes)

### Add Domain to Vercel

1. In Vercel project settings, go to "Domains"
2. Enter your domain (e.g., `crusade-tournament.com`)
3. Click "Add"
4. Follow the DNS instructions Vercel provides
5. Wait 24-48 hours for DNS to propagate

### Update Tournament URLs

1. Go to admin panel
2. Click "Settings"
3. Update:
   - Google Forms URL
   - Discord URL
   - Tebex URL
4. Save changes

---

## Troubleshooting

### "Database Connection Failed"

**Problem**: Can't connect to PlanetScale

**Solution**:
1. Copy your connection string again from PlanetScale
2. Make sure it includes `?sslaccept=strict` at the end
3. In Vercel, update the `DATABASE_URL` environment variable
4. Redeploy: Click "Deployments" → Select latest → Click "Redeploy"

### "Admin Login Not Working"

**Problem**: Can't log in to admin panel

**Solution**:
1. Check that your email is in the `admin_emails` table
2. In PlanetScale console, run:
   ```sql
   SELECT * FROM admin_emails;
   ```
3. If your email isn't there, add it with the INSERT command from Step 4
4. Check Vercel logs for the login token

### "Migrations Failed"

**Problem**: Tables not created in database

**Solution**:
1. Go to PlanetScale console
2. Manually run the SQL from `drizzle/migrations/*.sql` files
3. Or run locally: `DATABASE_URL="your_connection_string" pnpm drizzle-kit migrate`

### "Build Failed on Vercel"

**Problem**: Deployment shows build error

**Solution**:
1. Click the failed deployment
2. Click "Logs" to see error details
3. Common fixes:
   - Missing environment variables (add them in Vercel settings)
   - TypeScript errors (run `pnpm check` locally to debug)
   - Dependency issues (run `pnpm install` locally)

---

## Monitoring Your Free Tier

### Check PlanetScale Usage

1. Go to PlanetScale dashboard
2. Click "Overview"
3. See your monthly usage:
   - Row reads (limit: 1 billion/month)
   - Row writes (limit: 10 million/month)
   - Storage (limit: 5GB)

**Tip**: With ~100 teams and daily updates, you'll use less than 1% of free tier limits!

### Check Vercel Usage

1. Go to Vercel dashboard
2. Click your project
3. Go to "Analytics" tab
4. See bandwidth and requests used

**Tip**: With ~1000 visitors/month, you'll use less than 5% of free tier limits!

---

## Upgrading Later (Optional)

If your tournament grows, upgrade anytime:

| When | Service | Cost |
|------|---------|------|
| >1B reads/month | PlanetScale Pro | $29/month |
| >100GB bandwidth | Vercel Pro | $20/month |
| Custom analytics | Both | Included |

---

## Next Steps

1. ✅ Deploy your website
2. ✅ Add admin email
3. ✅ Test all features
4. ✅ Add tournament details in admin panel
5. ✅ Share with your community
6. ✅ Monitor performance

---

## Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **PlanetScale Docs**: https://planetscale.com/docs
- **Drizzle ORM Docs**: https://orm.drizzle.team
- **GitHub Help**: https://docs.github.com

**You're all set! Your tournament website is now live and free! 🚀**
