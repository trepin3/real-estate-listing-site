# Development Guide

This document provides guidelines for developers working on the Bear Brothers Holdings platform.

## Development Setup

### Prerequisites

1. **Node.js** (v18 or higher)
2. **PostgreSQL** (v15 recommended)
3. **Git** for version control

### Initial Setup

```bash
# Clone and install
git clone <repository-url>
cd bear-brothers-holdings
npm install

# Configure environment
cp .env.example .env
# Edit .env with your local database credentials

# Setup database
npx prisma db push
npm run db:seed

# Start dev server
npm run dev
```

## Code Standards

### TypeScript

- Strict mode enabled
- No `any` types without explicit justification
- Use interfaces for object shapes
- Use type inference where clear

### Component Structure

```tsx
// Good: Clear, typed props
interface PropertyCardProps {
  property: PropertyWithImages;
  onInquire?: () => void;
}

export default function PropertyCard({ property, onInquire }: PropertyCardProps) {
  // Component logic
}
```

### File Naming

- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- API routes: `route.ts`
- Pages: `page.tsx`

### Styling

- Use Tailwind CSS utilities
- Mobile-first approach (`sm:`, `md:`, `lg:` breakpoints)
- Extract common patterns to `globals.css`
- Use `cn()` utility for conditional classes

## Git Workflow

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `refactor/description` - Code improvements
- `docs/description` - Documentation

### Commit Messages

Follow conventional commits:

```
feat: add property search functionality
fix: resolve lead form validation on Safari
refactor: extract image upload logic to hook
docs: update API documentation
```

### Pull Requests

1. Create descriptive PR title
2. Include summary of changes
3. Link related issues
4. Add screenshots for UI changes
5. Ensure all tests pass

## Testing

### Manual Testing Checklist

Before submitting changes:

- [ ] Test on Chrome, Firefox, Safari
- [ ] Test on mobile viewport
- [ ] Test with slow network (Chrome DevTools)
- [ ] Verify form validation
- [ ] Check error states
- [ ] Confirm loading states

### Database Testing

```bash
# Reset database with seed data
npx prisma db push --force-reset
npm run db:seed
```

## Deployment

### Staging

Push to `staging` branch triggers auto-deploy to staging environment.

### Production

1. Merge to `main` branch
2. Auto-deploy via DigitalOcean App Platform
3. Verify deployment in dashboard
4. Run smoke tests

## Troubleshooting

### Common Issues

**Prisma client out of sync:**
```bash
npx prisma generate
```

**Database connection issues:**
- Verify DATABASE_URL in .env
- Check PostgreSQL is running
- Confirm network access to database

**Image upload fails:**
- Verify DO Spaces credentials
- Check bucket permissions
- Confirm CORS configuration

## API Reference

### Properties

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | List all properties |
| POST | `/api/properties` | Create property (auth required) |
| GET | `/api/properties/[id]` | Get single property |
| PUT | `/api/properties/[id]` | Update property (auth required) |
| DELETE | `/api/properties/[id]` | Delete property (auth required) |

### Leads

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | List all leads (auth required) |
| POST | `/api/leads` | Create lead (public) |
| PATCH | `/api/leads/[id]` | Update lead (auth required) |

### Settings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/settings` | Get site settings |
| PUT | `/api/settings` | Update settings (auth required) |

## Performance Guidelines

1. **Images**: Always use Next.js Image component
2. **Data Fetching**: Use server components where possible
3. **Client Components**: Mark with `"use client"` only when needed
4. **Caching**: Leverage ISR with appropriate revalidation times

## Security Checklist

- [ ] Validate all user input
- [ ] Use parameterized queries (Prisma handles this)
- [ ] Protect admin routes with middleware
- [ ] Sanitize file uploads
- [ ] Keep dependencies updated
