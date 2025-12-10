# Changelog

All notable changes to Referly will be documented in this file.

## [1.0.0] - 2024-12-09

### Added
- Initial release of Referly job portal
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
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/referly

# Public URL of the site (for SEO and sharing)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Secret for JWT token signing (use a strong random string in production)
JWT_SECRET=referly-secret-key-change-in-production

# Secret for seed endpoint in production (optional)
SEED_SECRET=your-seed-secret
