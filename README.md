# hireAIble — AI-Powered Job Discovery

> AI-powered job discovery that makes you hireAIble

hireAIble is an AI-first job search platform that uses intelligent resume analysis and career recommendations to match candidates with the perfect opportunities. Upload your resume for instant AI-powered job matching, or describe your ideal role and let AI find the best fits.

## Features

- **AI Resume Analysis**: Upload your resume and get personalized job matches, career recommendations, and skill gap analysis powered by Gemini AI
- **AI Job Description Search**: Describe your ideal job in natural language and let AI find matching opportunities
- **Job Listings**: Browse curated job opportunities with advanced search and filters
- **SEO Optimized**: Dynamic meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- **Social Sharing**: Share jobs via WhatsApp, Telegram, Twitter, Facebook, LinkedIn, and email
- **Admin Dashboard**: Create, edit, and delete job postings with AI-powered autofill from LinkedIn/WhatsApp posts
- **Responsive Design**: Mobile-first, accessible UI
- **Full-text Search**: Search across titles, companies, descriptions, and skills

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **AI**: Google Gemini 2.0 Flash (for resume analysis and job extraction)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Authentication**: JWT tokens
- **Validation**: Zod
- **OCR**: Tesseract.js (client-side image text extraction)
- **PDF**: PDF.js (client-side PDF text extraction)

## Getting Started

### Prerequisites

- Node.js >= 20.19.0
- MongoDB database (local or cloud like MongoDB Atlas)
- Gemini API Key (get from Google AI Studio)

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/abdurrahmanshkh/jobsportal.git
cd hireable
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create environment file:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Configure environment variables in `.env.local`:
\`\`\`env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hireable
NEXT_PUBLIC_SITE_URL=http://localhost:3000
JWT_SECRET=your-secret-key-change-in-production
ADMIN_PASSWORD=your-admin-password
SEED_SECRET=your-seed-secret-for-production
GEMINI_API_KEY=your-gemini-api-key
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

1. Navigate to `/admin/login`
2. Enter your name and phone number
3. Password: Enter Admin password as set in env variables
4. After login, you can create, edit, and delete jobs
5. Use AI Autofill to extract job details from LinkedIn posts, WhatsApp messages, PDFs, or images

## AI Features

### Resume Analysis
- Upload your resume (PDF) on the home or jobs page
- Get instant AI-powered analysis including:
  - Resume quality score (0-100)
  - Key strengths and areas for improvement
  - Skill gap analysis
  - Certification recommendations
  - Career advancement strategies
  - Automatically applied job filters based on your profile

### Job Description Search
- Describe your ideal job in natural language
- AI extracts relevant filters and finds matching opportunities
- No resume needed - just describe what you're looking for

### Admin AI Autofill
- Paste LinkedIn posts, WhatsApp messages, or job descriptions
- Upload PDF job descriptions or image posters
- AI automatically extracts and fills job details
- Review and modify before publishing

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| MONGODB_URI | MongoDB connection string | Yes |
| NEXT_PUBLIC_SITE_URL | Public URL of the site | Yes |
| JWT_SECRET | Secret for JWT signing | Yes |
| GEMINI_API_KEY | Google Gemini API key for AI features | Yes |
| ADMIN_PASSWORD | Password for admin panel login | Yes |
| SEED_SECRET | Secret for production seeding | No |

## Deployment to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `MONGODB_URI`
   - `NEXT_PUBLIC_SITE_URL` (your Vercel URL)
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
   - `ADMIN_PASSWORD`
   - `SEED_SECRET` (optional)
4. Deploy!

### Vercel Environment Variables

Go to your Vercel project settings → Environment Variables and add:

\`\`\`
MONGODB_URI=mongodb+srv://...
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
JWT_SECRET=your-production-secret
GEMINI_API_KEY=your-gemini-api-key
ADMIN_PASSWORD=your-admin-password
SEED_SECRET=your-seed-secret
\`\`\`

## API Endpoints

### Public

- `GET /api/jobs` — List jobs with filters and pagination
- `GET /api/jobs/:slug` — Get single job by slug
- `GET /api/jobs/seed` — Seed sample data (dev only or with secret)

### AI Features

- `POST /api/ai/analyze-resume` — Analyze resume and generate job filters
- `POST /api/ai/analyze-job-description` — Analyze job description text
- `POST /api/ai/extract-job` — Extract job details from text/posts

### Admin (requires authentication)

- `POST /api/admin/login` — Admin login
- `GET /api/admin/jobs` — List all jobs (including inactive)
- `POST /api/admin/jobs` — Create new job
- `PATCH /api/admin/jobs/:id` — Update job
- `DELETE /api/admin/jobs/:id` — Delete job

## Color Palette

- **Primary (Navy)**: #0F172A
- **Accent (Blue-Purple Gradient)**: #2563EB to #9333EA
- **Charcoal**: #111827
- **Light Background**: #F8FAFC

## License

MIT

## Author

Built by [Abdur Rehman Shaikh](https://abdurrahmanshkh.vercel.app/)
