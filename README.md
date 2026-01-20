# Bear Brothers Holdings - Real Estate Lead Generation Platform

A modern, full-stack real estate website built with Next.js 14 for property listings and lead capture. Features a comprehensive admin portal for property management and lead tracking.

> **Portfolio Project**: This project demonstrates full-stack development, QA methodology, and systematic debugging practices. See [PROJECT_MOTIVATION.md](./docs/PROJECT_MOTIVATION.md) for detailed context and [BUGFIXES.md](./BUGFIXES.md) for documented bug resolutions.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?style=flat-square&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-5.10-2D3748?style=flat-square&logo=prisma)

## Project Overview

### Why This Project Was Built

This platform was developed to solve real business challenges for a family-owned real estate company:

1. **Lead Generation**: Convert website visitors into qualified leads through strategic CTA placement
2. **Property Showcase**: Display listings with professional photo galleries and detailed information
3. **Business Operations**: Streamline property management and lead follow-up with an intuitive admin portal
4. **Mobile-First**: Ensure excellent UX on mobile devices where most real estate searches happen

### Key Features

#### Public Website
- Responsive property grid with dynamic filtering
- Individual property pages with swipe-enabled photo galleries
- Lead capture modal on every property listing
- Persistent "Call Now" CTA for immediate contact
- SEO-optimized pages with Open Graph meta tags

#### Admin Portal
- **Dashboard**: Real-time stats on leads, properties, and conversions
- **Property Management**: Full CRUD with drag-drop image uploads
- **Lead Management**: Track inquiries, mark as contacted, view lead history
- **Settings**: Configure notification preferences and company info
- **Mobile-Responsive**: Manage properties on-the-go from any device

#### Lead Notifications
- Email alerts via Resend for new inquiries
- Optional SMS notifications via Twilio
- Configurable notification recipients in admin settings

## Technical Architecture

### Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14 (App Router) | Server components, API routes, ISR |
| Language | TypeScript | Type safety, better DX |
| Database | PostgreSQL | Relational data, ACID compliance |
| ORM | Prisma | Type-safe queries, migrations |
| Authentication | Auth.js v5 | Secure admin sessions |
| Styling | Tailwind CSS | Utility-first, responsive design |
| Image Storage | DigitalOcean Spaces | S3-compatible CDN |
| Email | Resend | Transactional email delivery |
| SMS | Twilio (optional) | Text message notifications |
| Hosting | DigitalOcean App Platform | Managed deployment |

### Database Schema

```
User (admin accounts)
├── id, email, passwordHash, name, role

Property
├── id, slug, title, description, price
├── address, city, state, zipCode
├── bedrooms, bathrooms, squareFeet, lotSize, yearBuilt
├── propertyType, status, featured, sortOrder
└── images[] → PropertyImage

PropertyImage
├── id, propertyId, url, altText, isPrimary, sortOrder

Lead
├── id, name, email, phone, message
├── propertyId (reference), source
├── isContacted, notes, createdAt

SiteSettings
├── companyName, phoneNumber, email
├── notificationEmail, notificationPhone
├── enableEmailNotifications, enableSmsNotifications
```

### Project Structure

```
bear-brothers-holdings/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Sample data seeder
├── src/
│   ├── app/
│   │   ├── (public)/          # Public routes
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── properties/    # Property listings
│   │   │   ├── contact/       # Contact page
│   │   │   └── about/         # About page
│   │   ├── admin/             # Protected admin routes
│   │   │   ├── page.tsx       # Dashboard
│   │   │   ├── properties/    # Property management
│   │   │   ├── leads/         # Lead management
│   │   │   └── settings/      # Site settings
│   │   └── api/               # API endpoints
│   ├── components/
│   │   ├── layout/            # Header, Footer, CTABanner
│   │   ├── property/          # PropertyCard, Grid, Gallery
│   │   ├── lead/              # LeadForm, InquiryModal
│   │   └── admin/             # Admin UI components
│   ├── lib/
│   │   ├── prisma.ts          # Database client
│   │   ├── s3.ts              # Image upload utility
│   │   ├── notifications.ts   # Email/SMS service
│   │   └── utils.ts           # Helper functions
│   └── auth.ts                # Authentication config
├── .github/workflows/
│   └── nightly-backup.yml     # Automated DB backups
└── .do/
    └── app.yaml               # DigitalOcean deployment
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- DigitalOcean account (for Spaces and deployment)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/bear-brothers-holdings.git
cd bear-brothers-holdings

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Push database schema
npx prisma db push

# Seed sample data
npm run db:seed

# Start development server
npm run dev
```

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://..."

# Authentication
AUTH_SECRET="generate-with-openssl-rand-base64-32"

# DigitalOcean Spaces
DO_SPACES_ACCESS_KEY="..."
DO_SPACES_SECRET_KEY="..."
DO_SPACES_BUCKET="..."
DO_SPACES_ENDPOINT="https://nyc3.digitaloceanspaces.com"

# Email (Resend)
RESEND_API_KEY="re_..."
NOTIFICATION_EMAIL="..."

# SMS (Optional - Twilio)
TWILIO_ACCOUNT_SID=""
TWILIO_AUTH_TOKEN=""
TWILIO_PHONE_NUMBER=""

# Public
NEXT_PUBLIC_PHONE_NUMBER="(555) 123-4567"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Deployment

### DigitalOcean App Platform

1. Connect your GitHub repository
2. Import the `.do/app.yaml` configuration
3. Set environment variables in the App Platform dashboard
4. Deploy!

### Database Backups

Automated nightly backups via GitHub Actions:
- Runs at 2 AM UTC daily
- Compresses and uploads to DigitalOcean Spaces
- Retains 30 days of backups
- Manual trigger available

## Performance Optimizations

- **ISR (Incremental Static Regeneration)**: Property pages revalidate every 5 minutes
- **Image Optimization**: Next.js Image component with WebP/AVIF
- **Database Indexing**: Optimized queries on status, slug, and timestamps
- **Lazy Loading**: Images load on scroll for faster initial page load
- **Code Splitting**: Automatic chunk optimization by Next.js

## Security Considerations

- Auth.js v5 with JWT session strategy
- Middleware-protected admin routes
- CSRF protection on all mutations
- Input validation with Zod schemas
- Parameterized database queries (Prisma)
- Secure file upload validation

## Future Enhancements

- [ ] Google Analytics integration for visitor stats
- [ ] Advanced lead scoring system
- [ ] Property comparison feature
- [ ] Virtual tour integration
- [ ] Multi-language support

## Documentation

| Document | Description |
|----------|-------------|
| [README.md](./README.md) | Project overview and setup instructions |
| [PROJECT_MOTIVATION.md](./docs/PROJECT_MOTIVATION.md) | Why this project was built, technical decisions, skills demonstrated |
| [BUGFIXES.md](./BUGFIXES.md) | Bug tracking and resolution documentation for QA portfolio |
| [CHANGELOG.md](./CHANGELOG.md) | Version history and release notes |
| [SETUP.md](./SETUP.md) | Detailed setup and deployment guide |
| [DEVELOPMENT.md](./docs/DEVELOPMENT.md) | Development workflow and guidelines |

## For Recruiters

This project showcases:

- **Full-Stack Development**: Next.js 14, TypeScript, PostgreSQL, Prisma ORM
- **Modern React Patterns**: Server Components, App Router, hooks, context
- **Database Design**: Relational schema with proper indexing and migrations
- **Authentication**: Secure admin portal with Auth.js v5
- **Cloud Integration**: Image CDN, transactional email, SMS notifications
- **DevOps**: CI/CD pipelines, automated backups, production deployment
- **QA Methodology**: Systematic bug documentation and testing practices

See [PROJECT_MOTIVATION.md](./docs/PROJECT_MOTIVATION.md) for detailed technical decisions and [BUGFIXES.md](./BUGFIXES.md) for examples of debugging methodology.

## Contributing

This is a private project for Bear Brothers Holdings LLC. For inquiries, please contact the repository owner.

## License

All rights reserved. This code is proprietary to Bear Brothers Holdings LLC.

---

Built with care by a developer who believes in clean code and great user experiences.
