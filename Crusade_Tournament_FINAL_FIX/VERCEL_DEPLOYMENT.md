# Vercel Deployment Guide - The Crusade Tournament

This guide walks you through deploying The Crusade Tournament website to Vercel with a production database.

## Prerequisites

- Vercel account (free tier works)
- GitHub account (to connect your repository)
- A production database (MySQL/TiDB)
- Environment variables ready

## Step 1: Choose Your Database

### Option A: PlanetScale (Recommended - Free Tier Available)
PlanetScale is a MySQL-compatible serverless database platform perfect for Vercel deployments.

1. Go to [PlanetScale.com](https://planetscale.com)
2. Sign up for a free account
3. Create a new database called `crusade-tournament`
4. Go to "Connect" and select "Node.js"
5. Copy the connection string (looks like: `mysql://user:password@host/database?sslaccept=strict`)
6. Save this for later - you'll need it for environment variables

### Option B: Neon (PostgreSQL Alternative)
If you prefer PostgreSQL, Neon offers a free tier with generous limits.

1. Go to [Neon.tech](https://neon.tech)
2. Sign up and create a project
3. Copy your connection string
4. Note: You may need to adjust the schema since this project uses MySQL syntax

### Option C: AWS RDS or Google Cloud SQL
For more control and scalability, use managed database services. Ensure you configure:
- Security groups to allow Vercel IP ranges
- SSL connections enabled
- Automated backups

## Step 2: Prepare Your Code for Deployment

### Update Environment Variables

Create a `.env.production` file locally (do NOT commit this):

```env
# Database
DATABASE_URL=mysql://user:password@host/database?sslaccept=strict

# OAuth (Manus will provide these)
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Secrets
JWT_SECRET=your_secure_random_string_here

# Owner Info
OWNER_OPEN_ID=your_owner_id
OWNER_NAME=Your Name

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# Analytics (optional)
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

## Step 3: Push Code to GitHub

1. Create a new repository on GitHub
2. Initialize git in your project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Crusade Tournament website"
   git branch -M main
   git remote add origin https://github.com/yourusername/crusade-tournament.git
   git push -u origin main
   ```

## Step 4: Deploy to Vercel

1. Go to [Vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your GitHub repository
5. Configure project settings:
   - **Framework Preset**: Node.js
   - **Build Command**: `pnpm build`
   - **Output Directory**: `dist`
   - **Install Command**: `pnpm install`

6. Click "Environment Variables" and add all variables from Step 2
7. Click "Deploy"

## Step 5: Run Database Migrations

After deployment, you need to set up the database schema:

### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Link your project:
   ```bash
   vercel link
   ```

3. Pull environment variables:
   ```bash
   vercel env pull .env.production.local
   ```

4. Run migrations:
   ```bash
   DATABASE_URL="your_production_connection_string" pnpm drizzle-kit migrate
   ```

### Option B: Using PlanetScale Console

1. Go to your PlanetScale database dashboard
2. Click "Console"
3. Copy the SQL from `drizzle/migrations/*.sql` files
4. Paste and execute in the console

### Option C: Create a Migration Endpoint

Create a one-time migration endpoint in your server:

```typescript
// server/migrate.ts
import { migrate } from "drizzle-orm/mysql2/migrator";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

export async function runMigrations() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL!);
  const db = drizzle(connection);
  
  await migrate(db, { migrationsFolder: "./drizzle/migrations" });
  await connection.end();
}
```

Then call this from your deployment hook.

## Step 6: Set Up Admin Emails

After deployment, add your admin emails to the database:

1. Connect to your production database using a MySQL client
2. Run:
   ```sql
   INSERT INTO admin_emails (email, created_at) VALUES ('your-email@example.com', NOW());
   ```

3. Alternatively, use the admin panel once deployed to add emails

## Step 7: Configure Custom Domain (Optional)

1. In Vercel project settings, go to "Domains"
2. Add your custom domain
3. Follow Vercel's DNS configuration instructions
4. Update your tournament URLs in the admin panel

## Step 8: Set Up Automated Backups

### PlanetScale Backups
- PlanetScale automatically backs up your database daily
- Access backups in the "Backups" section of your database

### Manual Backups
```bash
# Export database
mysqldump -u user -p -h host database_name > backup.sql

# Import database
mysql -u user -p -h host database_name < backup.sql
```

## Troubleshooting

### "Cannot connect to database" Error
- Verify DATABASE_URL is correct
- Check that your database allows connections from Vercel's IP ranges
- Ensure SSL is enabled if required by your database provider
- Test connection locally: `DATABASE_URL="..." pnpm drizzle-kit push`

### "Migration failed" Error
- Ensure all migration files are in `drizzle/migrations/`
- Check that the database schema matches your Drizzle schema
- Run migrations manually using PlanetScale console

### "Admin login not working" Error
- Verify admin emails are in the `admin_emails` table
- Check that JWT_SECRET is set correctly
- Ensure email verification tokens are being generated

### Performance Issues
- Check database query performance in PlanetScale dashboard
- Enable query caching if available
- Consider upgrading database tier if needed

## Environment Variables Reference

| Variable | Purpose | Required |
|----------|---------|----------|
| DATABASE_URL | MySQL connection string | Yes |
| JWT_SECRET | Session signing key | Yes |
| VITE_APP_ID | OAuth application ID | Yes |
| OAUTH_SERVER_URL | OAuth server endpoint | Yes |
| OWNER_OPEN_ID | Tournament owner ID | Yes |
| OWNER_NAME | Tournament owner name | Yes |
| BUILT_IN_FORGE_API_KEY | Manus API key | Yes |
| VITE_FRONTEND_FORGE_API_KEY | Frontend API key | Yes |

## Monitoring & Maintenance

### Check Database Health
```bash
# Connect to your database
mysql -u user -p -h host database_name

# Check table sizes
SELECT table_name, ROUND(((data_length + index_length) / 1024 / 1024), 2) AS size_mb
FROM information_schema.TABLES 
WHERE table_schema = 'crusade-tournament'
ORDER BY size_mb DESC;

# Check for errors
SHOW ENGINE INNODB STATUS;
```

### Monitor Vercel Logs
1. Go to your Vercel project dashboard
2. Click "Deployments"
3. Select the latest deployment
4. View logs in real-time

### Set Up Alerts
- Enable email notifications in Vercel for deployment failures
- Set up database alerts in PlanetScale for high query counts

## Rollback Procedure

If something goes wrong after deployment:

1. **Revert Code**: In Vercel, click "Deployments" and redeploy a previous version
2. **Restore Database**: Use PlanetScale backups to restore to a previous state
3. **Clear Cache**: In Vercel settings, clear the build cache and redeploy

## Next Steps

1. Test the live website thoroughly
2. Add your tournament details in the admin panel
3. Share the admin login link with your team
4. Monitor performance and user feedback
5. Plan for scaling if needed

## Support

For issues with:
- **Vercel**: Check [Vercel Docs](https://vercel.com/docs)
- **PlanetScale**: Check [PlanetScale Docs](https://planetscale.com/docs)
- **Database**: Check [Drizzle Docs](https://orm.drizzle.team)
