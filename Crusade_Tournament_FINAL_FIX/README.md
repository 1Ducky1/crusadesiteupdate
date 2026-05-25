# The Crusade Tournament Website

A full-stack Rust-themed tournament management website built with React, tRPC, Express, and MySQL. Features a public-facing tournament site with live countdown timer, team management, and a comprehensive admin panel for tournament organizers.

## Features

### Public Frontend
- **Rust-Themed Dark Aesthetic**: Gritty, post-apocalyptic design with rusted orange accents and industrial typography
- **Live Countdown Timer**: Real-time tournament start countdown with display across all 6 US time zones (EST, CST, MST, PST, AKST, HST)
- **Tournament Overview**: Dynamic content blocks with images managed by admins
- **Teams & Players Directory**: Display registered clans (up to 8 members) and solo players
- **Tournament Stages**: Information about Stage 1 (Preparation), Stage 2 (Conflict), and Stage 3 (Finale)
- **Rewards Section**: Display tournament prizes and rewards
- **Join Now**: Links to Google Forms application, Discord community, and Tebex store

### Admin Panel
- **Settings Management**: Configure tournament name, start date/time, maximum clan size, and external URLs
- **Team Management**: Create, edit, and delete teams/clans and solo players
- **Content Management**: Create and manage home page content blocks with image uploads
- **Application Tracking**: View and manage tournament applications with confirmation/rejection workflow
- **Owner Notifications**: Automatic email notifications when new applications are submitted

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4, shadcn/ui
- **Backend**: Express 4, tRPC 11, Node.js
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth 2.0
- **Storage**: S3-compatible storage for images and media
- **Testing**: Vitest

## Project Structure

```
client/
  src/
    components/          # Reusable UI components
    pages/              # Page components (Home, AdminDashboard)
    lib/                # Utilities and tRPC client
    index.css           # Global styles with Rust theme
drizzle/
  schema.ts             # Database schema definitions
  migrations/           # Database migrations
server/
  routers.ts            # tRPC procedure definitions
  db.ts                 # Database query helpers
  storage.ts            # S3 storage helpers
shared/                 # Shared types and constants
```

## Database Schema

### Tables
- **users**: OAuth user accounts with admin role support
- **tournament_settings**: Tournament configuration (name, countdown date, URLs, max clan size)
- **teams**: Clans and solo player entries
- **team_members**: Individual players within teams
- **applications**: Tournament applications via Google Forms
- **content_blocks**: Dynamic home page content with images

## Setup Instructions

### Prerequisites
- Node.js 22+
- pnpm package manager
- MySQL database
- Manus OAuth credentials

### Installation

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up environment variables**
   - DATABASE_URL: MySQL connection string
   - JWT_SECRET: Session signing secret
   - VITE_APP_ID: Manus OAuth app ID
   - OAUTH_SERVER_URL: Manus OAuth server URL
   - VITE_OAUTH_PORTAL_URL: Manus login portal URL
   - OWNER_OPEN_ID: Tournament owner's Manus ID
   - OWNER_NAME: Tournament owner's name

3. **Initialize database**
   ```bash
   pnpm drizzle-kit generate
   pnpm drizzle-kit migrate
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

5. **Run tests**
   ```bash
   pnpm test
   ```

## API Endpoints

All API calls go through `/api/trpc` with tRPC procedures:

### Public Procedures
- `settings.get`: Get tournament settings
- `teams.list`: List all teams
- `teams.get`: Get specific team
- `teams.getMembers`: Get team members
- `contentBlocks.list`: Get all content blocks
- `applications.submit`: Submit tournament application
- `auth.me`: Get current user
- `auth.logout`: Logout user

### Admin Procedures
- `settings.update`: Update tournament settings
- `teams.create`: Create new team
- `teams.update`: Update team
- `teams.delete`: Delete team
- `teams.addMember`: Add team member
- `teams.removeMember`: Remove team member
- `applications.list`: View all applications
- `applications.confirm`: Confirm application
- `applications.reject`: Reject application
- `contentBlocks.create`: Create content block
- `contentBlocks.update`: Update content block
- `contentBlocks.delete`: Delete content block
- `storage.upload`: Upload image file

## Customization

### Changing Tournament Details
1. Go to Admin Panel → Settings
2. Update tournament name, countdown date/time, and URLs
3. Changes are reflected immediately on the public site

### Adding Content Blocks
1. Go to Admin Panel → Content
2. Create new block with title, content, and optional image
3. Blocks appear on home page in creation order

### Managing Teams
1. Go to Admin Panel → Teams
2. Create clans or solo players
3. Add/remove team members (for clans)
4. Teams appear on public Players page

### Configuring External Links
Update these URLs in Admin Settings:
- **Google Forms**: Application form link
- **Discord**: Community server invite
- **Tebex**: Store/shop link

## Time Zone Support

The countdown timer displays tournament start time in all 6 US time zones:
- **EST**: Eastern Standard Time (UTC-5)
- **CST**: Central Standard Time (UTC-6)
- **MST**: Mountain Standard Time (UTC-7)
- **PST**: Pacific Standard Time (UTC-8)
- **AKST**: Alaska Standard Time (UTC-9)
- **HST**: Hawaii Standard Time (UTC-10)

## Styling & Theme

The site uses a Rust-themed dark aesthetic with:
- **Primary Colors**: Rusted orange (#c86432) for accents
- **Background**: Dark brown (#0f0a08)
- **Typography**: Orbitron font for headings, Roboto Mono for body
- **Textures**: Subtle diagonal patterns for depth

All colors are defined in `client/src/index.css` and can be customized via CSS variables.

## Deployment

The application is ready for deployment on Manus or any Node.js hosting platform:

1. Build the application
   ```bash
   pnpm build
   ```

2. Start production server
   ```bash
   pnpm start
   ```

The application runs on a single Node.js process and is compatible with Cloud Run and similar serverless platforms.

## Testing

Run the test suite with:
```bash
pnpm test
```

Tests cover:
- Settings management
- Team CRUD operations
- Application submission and management
- Admin access control
- Authentication flows

## Troubleshooting

### Countdown Timer Shows Wrong Time
- Ensure tournament start date/time is set correctly in Admin Settings
- Verify your server time is synchronized (NTP)
- Check that browser timezone is correctly detected

### Images Not Uploading
- Verify S3 storage credentials are configured
- Check file size is under 10MB
- Ensure file format is supported (JPEG, PNG, WebP, etc.)

### Admin Panel Not Accessible
- Verify you're logged in with an admin account
- Check that your user role is set to "admin" in the database
- Clear browser cookies and re-login

## Support

For issues or feature requests, contact the tournament organizers or check the Discord community.

## License

© 2026 The Crusade Tournament. All rights reserved.
