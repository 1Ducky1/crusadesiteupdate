# Deployment Checklist - The Crusade Tournament

Use this checklist to ensure everything is ready before deploying to Vercel.

## Pre-Deployment (Local)

- [ ] All tests passing: `pnpm test`
- [ ] No TypeScript errors: `pnpm check`
- [ ] Build succeeds locally: `pnpm build`
- [ ] Database schema is up to date: `pnpm drizzle-kit generate`
- [ ] All environment variables documented
- [ ] `.env.local` file created with test values
- [ ] Git repository initialized and committed

## Database Setup

- [ ] Choose database provider (PlanetScale, Neon, AWS RDS, etc.)
- [ ] Create production database
- [ ] Get connection string
- [ ] Test connection locally
- [ ] Save connection string securely

## GitHub Setup

- [ ] Repository created on GitHub
- [ ] Code pushed to main branch
- [ ] `.env` files added to `.gitignore`
- [ ] `drizzle/migrations` folder committed

## Vercel Configuration

- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Build settings configured:
  - [ ] Framework: Node.js
  - [ ] Build Command: `pnpm build`
  - [ ] Output Directory: `dist`
  - [ ] Install Command: `pnpm install`
- [ ] All environment variables added:
  - [ ] DATABASE_URL
  - [ ] JWT_SECRET
  - [ ] VITE_APP_ID
  - [ ] OAUTH_SERVER_URL
  - [ ] OWNER_OPEN_ID
  - [ ] OWNER_NAME
  - [ ] BUILT_IN_FORGE_API_KEY
  - [ ] VITE_FRONTEND_FORGE_API_KEY
  - [ ] (Other optional variables)

## Deployment

- [ ] Initial deployment successful
- [ ] No build errors in Vercel logs
- [ ] Website loads without errors
- [ ] Database migrations run successfully
- [ ] Admin login page accessible

## Post-Deployment Testing

- [ ] Home page loads and displays countdown
- [ ] All navigation links work
- [ ] Players page displays teams
- [ ] Stages page shows tournament stages
- [ ] Rewards page displays prize pool
- [ ] Join page shows all three buttons (Forms, Discord, Tebex)
- [ ] Admin login works with test email
- [ ] Admin panel accessible after login
- [ ] Can create/edit/delete teams
- [ ] Can edit tournament settings
- [ ] Can manage content blocks
- [ ] Database changes persist after refresh

## Admin Setup

- [ ] Admin email added to database
- [ ] Tournament name updated
- [ ] Countdown date/time set
- [ ] External URLs configured:
  - [ ] Google Forms URL
  - [ ] Discord URL
  - [ ] Tebex URL
- [ ] At least one content block created
- [ ] At least one team created for testing

## Monitoring

- [ ] Vercel deployment notifications enabled
- [ ] Database backup strategy configured
- [ ] Error logging configured
- [ ] Performance monitoring enabled

## Go Live

- [ ] Custom domain configured (if applicable)
- [ ] DNS records updated
- [ ] SSL certificate installed
- [ ] All team members have admin access
- [ ] Tournament details finalized
- [ ] Website link shared with community

## Post-Launch

- [ ] Monitor error logs daily for first week
- [ ] Check database performance
- [ ] Verify email notifications working
- [ ] Collect user feedback
- [ ] Plan for scaling if needed

---

**Deployment Date**: _______________

**Deployed By**: _______________

**Production URL**: _______________

**Notes**:
