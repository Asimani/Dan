# RealEstateHub - Setup Guide

Welcome to RealEstateHub, a modern real estate platform for buying, selling, and renting properties with integrated payment processing.

## Features

✅ Property browsing with advanced search filters  
✅ User authentication (buyers, sellers, agents)  
✅ Property listings and management  
✅ Secure booking system  
✅ Stripe payment integration  
✅ Admin dashboard with analytics  
✅ Favorites/saved properties  
✅ Contact inquiry system  

## Quick Start

### 1. Database Setup (Supabase)

The app uses Supabase PostgreSQL. To set up the database, you MUST run the SQL initialization script in Supabase:

**Steps:**
1. Visit [app.supabase.com](https://app.supabase.com) and open your RealEstateHub project
2. Go to the **SQL Editor** section in the left sidebar
3. Click **"New Query"**
4. Copy the entire SQL script from `/scripts/init-database.sql` (or use the interactive setup guide at `/setup`)
5. Paste it into the SQL editor
6. Click **"Run"** to execute the script

The script will automatically create these tables:
- `users` - User accounts (buyers, sellers, agents)
- `properties` - Property listings with full details
- `bookings` - Booking records with payment tracking
- `favorites` - User's saved properties
- `inquiries` - Contact inquiries from users

**⚠️ Important:** You MUST complete this step or the app will not work. You'll see a "Database Setup Required" message on the home page until the tables are created.

### 2. Environment Variables

Add these to your Vercel project (Settings → Environment Variables):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

Get these values from:
- **Supabase**: Project Settings → API
- **Stripe**: Developers → API Keys

### 3. Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Visit http://localhost:3000
```

## Project Structure

```
/app
  /api                 # API routes
    /auth             # Authentication endpoints
    /properties       # Property management
    /bookings         # Booking operations
    /payments         # Stripe payment processing
  /properties         # Property pages
    /[id]            # Property details
  /booking           # Booking flow
  /login            # Authentication pages
  /signup
  /admin            # Admin dashboard
  
/components          # Reusable React components
  /ui              # Shadcn UI components

/lib                 # Utilities
  /supabase.ts     # Supabase client & types
  /stripe.ts       # Stripe utilities
```

## Key Pages

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Browse featured properties |
| Browse | `/properties` | Search & filter all properties |
| Details | `/properties/[id]` | View property details |
| Booking | `/booking/[id]` | Book property & pay |
| Login | `/login` | User authentication |
| Signup | `/signup` | Create new account |
| Admin | `/admin` | Dashboard & analytics |

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Sign in

### Properties
- `GET /api/properties` - List properties (with filters)
- `POST /api/properties` - Create property (auth required)

### Bookings
- `POST /api/bookings` - Create booking (auth required)
- `GET /api/bookings` - Get user's bookings (auth required)

### Payments
- `POST /api/payments/create-intent` - Create Stripe payment intent (auth required)

## Stripe Testing

Use these test card numbers:

| Card | Number | Status |
|------|--------|--------|
| Visa | 4242 4242 4242 4242 | Success |
| Visa (declined) | 4000 0000 0000 0002 | Decline |

Use any future expiry date and any CVC (e.g., 12/25, 123).

## Features Overview

### 1. Property Search
- Filter by city, price range, property type, listing type
- View detailed property information
- Save properties to favorites

### 2. Booking System
- Select check-in/check-out dates
- Specify number of guests
- Calculate total price
- Secure payment with Stripe

### 3. Admin Dashboard
- View all properties and bookings
- Monitor revenue and active listings
- Track booking status

## Database Schema

### Users Table
```sql
- id (UUID)
- email (TEXT, unique)
- password_hash (TEXT)
- full_name (TEXT)
- user_type ('buyer', 'seller', 'agent')
- created_at (TIMESTAMP)
```

### Properties Table
```sql
- id (UUID)
- user_id (FK to users)
- title (TEXT)
- property_type ('house', 'apartment', 'commercial', 'land')
- listing_type ('sale', 'rent')
- price (DECIMAL)
- bedrooms, bathrooms, square_feet (INT)
- address, city, state, zip_code (TEXT)
- image_url (TEXT)
- amenities (JSONB array)
- status ('active', 'sold', 'rented')
```

### Bookings Table
```sql
- id (UUID)
- property_id (FK)
- user_id (FK)
- check_in_date (DATE)
- check_out_date (DATE)
- total_price (DECIMAL)
- status ('pending', 'confirmed', 'completed', 'cancelled')
- stripe_payment_id (TEXT)
```

## Common Tasks

### Add a New Property
1. Login as a seller/agent
2. Go to `/admin`
3. Click "Add Property"
4. Fill in details and submit

### Search Properties
1. Visit homepage or `/properties`
2. Use search filters (city, price, type)
3. Click "Search"
4. View and click on listings

### Book a Property
1. View property details
2. Click "Book Now"
3. Select dates and guests
4. Enter payment information
5. Complete payment

## Troubleshooting

### "Database Setup Required" Message on Home Page
**Problem:** Tables don't exist in Supabase
- Go to `/setup` page for interactive setup instructions
- Ensure the SQL script was executed successfully in Supabase SQL Editor
- Verify your Supabase URL and key are correct in environment variables
- Try refreshing the page after running the SQL script

### Database Connection Issues
- Confirm Supabase credentials in environment variables
- Check that NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set
- Verify database tables exist by checking Supabase → Database → Tables
- Ensure no typos in connection strings

### SQL Script Execution Errors
- Check the Supabase SQL Editor for error messages
- Try running one table creation command at a time to isolate the issue
- Verify you have proper permissions in Supabase
- Ensure you're using the correct Supabase project

### Payment Issues
- Verify Stripe API keys are correct
- Ensure payment intent creation is working
- Check Stripe dashboard for error logs
- Verify STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY are set

### Authentication Issues
- Clear browser localStorage/cookies
- Check Supabase Auth settings in project dashboard
- Verify email configuration in Supabase

## Security Considerations

✅ Passwords hashed with bcrypt  
✅ Secure JWT token handling  
✅ Row-level security policies (configure in Supabase)  
✅ Stripe PCI compliance  
✅ HTTPS only in production  

## Future Enhancements

- Email notifications for bookings
- Property reviews and ratings
- Advanced search filters (map view)
- Property image uploads
- Messaging between users
- Withdrawal and payout system

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Supabase & Stripe documentation
3. Check browser console for errors

---

**Built with Next.js, Supabase, Stripe, and Tailwind CSS**
