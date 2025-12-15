# Changelog

All notable changes to hireAIble will be documented in this file.

## [2.0.0] - 2024-12-14

### Added
- AI-powered resume analysis with Gemini 2.0 Flash
- AI job description search from natural language input
- Resume quality scoring and career recommendations
- Skill gap analysis and certification suggestions
- AI autofill for admin job posting from LinkedIn/WhatsApp
- PDF and image upload with client-side text extraction
- Tesseract.js for OCR from images
- PDF.js for PDF text extraction
- Automatic job filter application from AI analysis
- localStorage persistence for user profiles
- Career advancement strategies from AI

### Changed
- Rebranded from Referly to hireAIble
- Updated all metadata and SEO tags
- Enhanced hero section with AI focus
- Updated features section to highlight AI capabilities
- Improved filter design for mobile and desktop

## [1.0.0] - 2024-12-09

### Added
- Initial release of hireAIble job portal
- Public pages: Home, Jobs list, Job detail
- Admin dashboard with login, job management
- Full-text search across jobs
- Filters: location, remote, employment type, experience, salary
- Pagination (10 jobs per page)
- Social sharing: WhatsApp, Telegram, Twitter, Facebook, LinkedIn, Email, Copy link
- SEO optimization: dynamic meta tags, Open Graph, Twitter Cards
- JSON-LD structured data for JobPosting schema
- Share banner for promoting the portal
- CSV export for admin
- Rate limiting on login (5 attempts/hour)
- Input validation with Zod
- HTML sanitization for job descriptions
- JWT-based admin authentication
- Seed endpoint with 20 sample jobs
- Responsive, mobile-first design
- Dark mode support
- Accessibility features

### Security
- Server-side password verification
- JWT tokens with 24-hour expiry
- Rate limiting for brute-force protection
- Input sanitization to prevent XSS
- Protected seed endpoint in production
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
