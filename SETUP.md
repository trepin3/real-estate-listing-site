# Setup Instructions

## Step 1: Install Prerequisites

### Install Xcode Command Line Tools (Required for Git)
```bash
xcode-select --install
```

### Install Homebrew (if not installed)
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Install Node.js
```bash
brew install node
```

### Verify installations
```bash
node --version   # Should be 18+
npm --version    # Should be 9+
git --version    # Should be 2+
```

## Step 2: Set Up the Project

```bash
cd ~/Desktop/bear-brothers-holdings

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your actual values:
# - DATABASE_URL: Your PostgreSQL connection string
# - AUTH_SECRET: Generate with: openssl rand -base64 32
# - DO_SPACES_*: Your DigitalOcean Spaces credentials
# - RESEND_API_KEY: Your Resend API key
# - NEXT_PUBLIC_PHONE_NUMBER: Your business phone
```

## Step 3: Set Up Database

### Option A: Local PostgreSQL
```bash
brew install postgresql@15
brew services start postgresql@15

# Create database
createdb bear_brothers_holdings

# Update DATABASE_URL in .env:
# DATABASE_URL="postgresql://localhost:5432/bear_brothers_holdings"
```

### Option B: DigitalOcean Managed Database
1. Create a PostgreSQL database in DO dashboard
2. Copy the connection string to DATABASE_URL in .env

### Push schema and seed data
```bash
npx prisma db push
npm run db:seed
```

## Step 4: Initialize Git Repository

```bash
cd ~/Desktop/bear-brothers-holdings

# Initialize git
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: Bear Brothers Holdings real estate platform"
```

## Step 5: Push to GitHub

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/bear-brothers-holdings.git
git branch -M main
git push -u origin main
```

## Step 6: Start Development

```bash
npm run dev
```

Visit http://localhost:3000 to see your site!

## Step 7: Deploy to DigitalOcean

1. Go to DigitalOcean App Platform
2. Create new app from GitHub repository
3. Import `.do/app.yaml` configuration
4. Set environment variables in the dashboard
5. Deploy!

## Default Admin Login

After seeding:
- **Email**: admin@bearbrothers.com
- **Password**: admin123

**Important**: Change this password immediately after first login!

## Troubleshooting

### "prisma: command not found"
```bash
npm install
npx prisma generate
```

### Database connection errors
- Verify DATABASE_URL is correct
- Ensure PostgreSQL is running
- Check firewall/network settings

### Images not uploading
- Verify DO Spaces credentials
- Check bucket exists and is public
- Confirm CORS is configured on the bucket

## Support

For issues, please check:
1. This SETUP.md guide
2. The README.md file
3. docs/DEVELOPMENT.md for coding standards
