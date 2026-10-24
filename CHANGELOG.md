# Changelog

All notable changes to hireAIble will be documented in this file.

## [2.0.0] - 2026-10-24

### Added
- Native dark mode support with animated Sun/Moon toggle in header and 3-way appearance selector (Light/Dark/System)
- Dedicated `/updates` shareable changelog page with 1-click social sharing (WhatsApp, Twitter/X, LinkedIn, Copy Link)
- Interactive "What's New" modal popup on the home page with local storage persistence
- Navigation discovery triggers in Header and Footer with glowing telemetry badges
- Symmetrical 2x2 mobile metadata ribbon on job detail pages
- Compact salary formatting with smart 'K' notation (e.g. ₹33.3K - 50K/mo)
- High-visibility 1200x630 OpenGraph card and dynamic individual job OG link sharing

### Changed
- Upgraded AI engine from Gemini 2.0 Flash to Gemini 3.5 Flash series with 17+ domain rubrics and strict structured JSON outputs
- Architectural UI/UX redesign: custom typography (Outfit + JetBrains Mono), studio card surfaces, and calibrated light/dark contrast
- Streamlined admin dashboard: 5-column job management table with zero horizontal scroll and direct Edit/Delete buttons
- Mobile-first responsiveness: eliminated all horizontal scroll blowout and text clipping down to 320px screens
- Replaced old logo SVG with high-resolution official brand assets

## [1.0.0] - 2025-12-14

### Added
- Initial launch of hireAIble verified job portal
- AI-powered resume analysis with Gemini 2.0 Flash
- AI job description search from natural language input
- Resume quality scoring and career advancement recommendations
- Skill gap analysis and certification suggestions
- Client-side PDF and image OCR extraction (PDF.js + Tesseract.js)
- Public pages: Home, Jobs list, Job detail
- Admin dashboard with login, job management, and CSV export
- Full-text search and multi-parameter filters (location, remote, salary, experience)
- JSON-LD structured data for Google JobPosting schema
- Social sharing integrations for job openings
- Rate limiting, JWT authentication, and input sanitization
\`\`\`

```plaintext file=".env.example"
# MongoDB connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hireable

# Public URL of the site (for SEO and sharing)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Secret for JWT token signing (use a strong random string in production)
JWT_SECRET=hireable-secret-key-change-in-production

# Google Gemini API key for AI features
GEMINI_API_KEY=your-gemini-api-key-here

# Admin Password for login
ADMIN_PASSWORD=your-admin-password

# Secret for seed endpoint in production (optional)
SEED_SECRET=your-seed-secret
