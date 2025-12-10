# Referly — Curated Job Referrals

> One link, every opportunity.

Referly is a job portal that collects curated job opportunities from professionals and presents them to job seekers with search, filters, pagination, SEO-friendly job pages, and sharing capabilities.

## Alternative Names
- **JobBridge** — Connecting talent with opportunities
- **ReferNet** — Your network for job referrals

## Features

- **Job Listings**: Browse curated job opportunities with search and filters
- **SEO Optimized**: Dynamic meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- **Social Sharing**: Share jobs via WhatsApp, Telegram, Twitter, Facebook, LinkedIn, and email
- **Admin Dashboard**: Create, edit, and delete job postings
- **Responsive Design**: Mobile-first, accessible UI
- **Full-text Search**: Search across titles, companies, descriptions, and skills

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Authentication**: JWT tokens
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js >= 20.19.0
- MongoDB database (local or cloud like MongoDB Atlas)

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/referly.git
cd referly
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create environment file:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Configure environment variables in \`.env.local\`:
\`\`\`env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/referly
NEXT_PUBLIC_SITE_URL=http://localhost:3000
JWT_SECRET=your-secret-key-change-in-production
SEED_SECRET=your-seed-secret-for-production
\`\`\`

5. Start development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000)

### Seeding Sample Data

In development, visit:
\`\`\`
http://localhost:3000/api/jobs/seed
\`\`\`

In production, use the secret:
\`\`\`
http://yoursite.com/api/jobs/seed?secret=YOUR_SEED_SECRET
\`\`\`

## Admin Access

1. Navigate to \`/admin/login\`
2. Enter your name and phone number
3. Password: \`KTMRA2025\`
4. After login, you can create, edit, and delete jobs

## Available Scripts

- \`npm run dev\` — Start development server
- \`npm run build\` — Build for production
- \`npm run start\` — Start production server
- \`npm run lint\` — Run ESLint

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| MONGODB_URI | MongoDB connection string | Yes |
| NEXT_PUBLIC_SITE_URL | Public URL of the site | Yes |
| JWT_SECRET | Secret for JWT signing | Yes |
| SEED_SECRET | Secret for production seeding | No |

## Deployment to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - \`MONGODB_URI\`
   - \`NEXT_PUBLIC_SITE_URL\` (your Vercel URL)
   - \`JWT_SECRET\`
   - \`SEED_SECRET\` (optional)
4. Deploy!

### Vercel Environment Variables

Go to your Vercel project settings → Environment Variables and add:

\`\`\`
MONGODB_URI=mongodb+srv://...
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
JWT_SECRET=your-production-secret
SEED_SECRET=your-seed-secret
\`\`\`

## API Endpoints

### Public

- \`GET /api/jobs\` — List jobs with filters and pagination
- \`GET /api/jobs/:slug\` — Get single job by slug
- \`GET /api/jobs/seed\` — Seed sample data (dev only or with secret)

### Admin (requires authentication)

- \`POST /api/admin/login\` — Admin login
- \`GET /api/admin/jobs\` — List all jobs (including inactive)
- \`POST /api/admin/jobs\` — Create new job
- \`PATCH /api/admin/jobs/:id\` — Update job
- \`DELETE /api/admin/jobs/:id\` — Delete job

## Color Palette

- **Primary (Navy)**: #0F172A
- **Accent (Teal)**: #06B6D4
- **Charcoal**: #111827
- **Light Background**: #F8FAFC

## License

MIT

## Author

Built by [Abdur Rehman Shaikh](https://abdurrahmanshkh.vercel.app/)
