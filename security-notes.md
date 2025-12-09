# Security Notes — Referly

## Authentication

### Fixed Password
- The admin password is fixed to \`KTMRA2025\` as per requirements
- Password verification happens server-side only
- Password is **never** stored in localStorage (only name and phone)

### JWT Tokens
- Short-lived JWT tokens (24 hours) are used for admin sessions
- Tokens are signed using HS256 algorithm
- JWT secret should be set via \`JWT_SECRET\` environment variable
- In production, use a strong, randomly generated secret

## Rate Limiting

### Login Protection
- Maximum 5 login attempts per IP address per hour
- After 5 failed attempts, the IP is blocked for 1 hour
- Rate limit is reset on successful login
- Implemented using in-memory storage (consider Redis for production scaling)

## Input Validation

### Server-side Validation
- All API inputs are validated using Zod schemas
- Validation errors return descriptive messages
- Invalid data is rejected before database operations

### HTML Sanitization
- Job descriptions are sanitized to prevent XSS attacks
- Basic HTML entities are escaped
- Safe markdown-like formatting is supported

## Database Security

### MongoDB
- Connection uses environment variables (never hardcoded)
- Mongoose models define strict schemas
- Text indexes are used for search (no raw user input in queries)

## API Security

### Authorization
- Admin endpoints require valid JWT token in Authorization header
- Token format: \`Bearer <token>\`
- Invalid or expired tokens return 401 Unauthorized

### Seed Endpoint Protection
- \`/api/jobs/seed\` is protected:
  - In development: accessible without secret
  - In production: requires \`?secret=SEED_SECRET\` query parameter

## Client-side Storage

### localStorage Usage
- Only non-sensitive data stored: admin name, phone, JWT token
- Password is **never** stored client-side
- Token is used for API authentication

## Recommendations for Production

1. **Use strong JWT secret**: Generate with \`openssl rand -base64 32\`
2. **Enable HTTPS**: Vercel provides this by default
3. **Consider Redis**: For rate limiting in multi-instance deployments
4. **Add CORS**: If API is accessed from different domains
5. **Implement audit logging**: Track who creates/edits jobs
6. **Add CAPTCHA**: For additional login protection
7. **Regular token rotation**: Implement refresh tokens for longer sessions
