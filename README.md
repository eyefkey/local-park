# Local Parking Space System

A comprehensive parking management system designed for local communities and businesses.

## Features

- Easy vehicle registration with visitor details
- Real-time parking space monitoring
- Automated visitor management
- Vehicle release request system
- Encrypted sensitive data (plate numbers, contact numbers, license numbers)
- Dark mode support
- Responsive design (mobile, tablet, desktop)

## Two Deployment Options

### Option 1: Full Laravel Application (Backend + Frontend)

The main application built with Laravel 11 + React + Inertia.js + TypeScript.

**Tech Stack:**
- Laravel 11
- React 19
- Inertia.js 2.0
- TypeScript
- Tailwind CSS 4
- Radix UI Components

**Setup:**
```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm run dev
php artisan serve
```

### Option 2: Standalone HTML (No Backend Required)

A fully client-side version perfect for quick demos or static hosting.

**Files:**
- `index.html` - Standalone page with all functionality
- `vercel.json` - Vercel deployment configuration

**Features:**
- No backend required
- Data stored in browser localStorage
- Full form validation
- Pagination support
- Deploy anywhere (Vercel, Netlify, GitHub Pages, etc.)

**Deploy to Vercel:**
1. Use the pre-packaged `parking-deploy.zip` file
2. Go to https://vercel.com/new
3. Upload the ZIP file
4. Click Deploy

**Or deploy manually:**
```bash
cd deploy-parking
vercel
```

## How It Works

1. **Register Vehicle**: Visitors fill out the form with their details
2. **Submit Request**: Form data is validated and stored
3. **View Entries**: All parking requests appear in the table
4. **Request Release**: Parked vehicles can request release
5. **Status Tracking**: Track parked, release requested, and released vehicles

## Security

- Contact numbers are validated (11 digits)
- Plate numbers limited to 7 characters
- All sensitive data encrypted in the full Laravel version
- Client-side validation on both versions

## License

Open source - feel free to use and modify for your needs.