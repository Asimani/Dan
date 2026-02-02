# Demo Mode Guide

## What is Demo Mode?

When you first load RealEstateHub, if your Supabase database hasn't been initialized yet, the app automatically loads **Demo Mode**. This allows you to explore the full functionality of the platform with sample properties before setting up your own database.

## Demo Mode Features

In Demo Mode, you get:
- 6 sample properties across different cities and types
- Full search and filtering functionality  
- Property detail pages with booking capability
- All UI components fully interactive
- The same user experience as with real data

## Demo Properties

The demo includes properties like:
- **Modern Downtown Apartment** - $2,500/month rent in New York
- **Luxury Penthouse** - $3.5M for sale in Los Angeles
- **Suburban Family Home** - $450K for sale in Chicago
- **Studio Near Tech Park** - $1,800/month rent in San Francisco
- **Garden Apartment** - $2,100/month rent in Boston
- **Executive Townhouse** - $850K for sale in Miami

## How to Switch to Real Data

1. **Go to `/setup`** - Open the Database Setup Guide
2. **Follow the steps** - Run the SQL script in your Supabase SQL Editor
3. **Refresh the page** - Once tables are created, the app automatically uses real data

## Demo vs Real Data

### Demo Mode (Current)
- Sample data from `/lib/demo-data.ts`
- Displays **"Demo Mode"** banner
- Search and filtering works on sample data
- Perfect for testing and understanding the platform

### Real Data (After Setup)
- Your own database in Supabase
- No banner, fully branded experience
- Add, edit, delete your own properties
- User authentication and payments fully functional

## Testing Demo Features

Try these actions in Demo Mode:
- **Search** - Filter by city, type, price range
- **View Details** - Click any property to see full details
- **Test Booking** - See the booking flow (won't create actual bookings)
- **Responsive Design** - Try on different screen sizes

## Next Steps

When you're ready to use your own data:

1. Visit [/setup](/setup)
2. Copy the SQL script
3. Execute it in Supabase SQL Editor
4. Refresh the page

That's it! Your app will instantly switch from demo data to your real database.
