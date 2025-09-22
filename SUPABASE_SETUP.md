# Supabase Integration Setup Guide

This guide will help you set up Supabase for the Velocity Freight Logistics application.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com))
2. Node.js and npm installed
3. The application already running locally

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - Name: `velocity-freight-logistics`
   - Database Password: (choose a strong password)
   - Region: (choose closest to your users)
5. Click "Create new project"

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy the following values:
   - Project URL
   - Anon public key

## Step 3: Configure Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values with your actual Supabase credentials:

```env
REACT_APP_SUPABASE_URL=your_actual_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_actual_supabase_anon_key
```

## Step 4: Set Up the Database Schema

1. In your Supabase dashboard, go to the SQL Editor
2. Copy the contents of `database-schema.sql` from your project
3. Paste it into the SQL Editor
4. Click "Run" to execute the schema

This will create all necessary tables:
- `users` - User profiles
- `shipments` - Shipment data
- `tracking_events` - Tracking history
- `contact_messages` - Contact form submissions
- `testimonials` - Customer testimonials
- `services` - Service offerings

## Step 5: Configure Authentication

1. In your Supabase dashboard, go to Authentication > Settings
2. Configure the following:
   - Site URL: `http://localhost:3000` (for development)
   - Redirect URLs: `http://localhost:3000`
3. Enable email confirmations if desired

## Step 6: Test the Integration

1. Restart your development server:
   ```bash
   npm start
   ```

2. Test the following features:
   - User registration and login
   - Contact form submission
   - Shipment tracking (you'll need to add test data)
   - Services and testimonials loading

## Step 7: Add Test Data (Optional)

To test the tracking functionality, you can add sample shipments:

1. Go to Table Editor in your Supabase dashboard
2. Navigate to the `shipments` table
3. Add a test shipment with a tracking number
4. Add corresponding tracking events in the `tracking_events` table

## Features Integrated

### Authentication
- User registration and login
- Protected routes
- User profile management

### Database Operations
- Contact form submissions stored in database
- Services loaded from database with fallback to static data
- Testimonials loaded from database with fallback to static data
- Shipment tracking with real-time data

### Real-time Features
- Authentication state management
- Database subscriptions for real-time updates

## Troubleshooting

### Common Issues

1. **Environment variables not loading**
   - Ensure `.env.local` is in the project root
   - Restart the development server after adding variables

2. **Database connection errors**
   - Verify your Supabase URL and key are correct
   - Check if your Supabase project is active

3. **Authentication not working**
   - Check your Site URL and Redirect URLs in Supabase settings
   - Ensure email confirmation is properly configured

4. **Data not loading**
   - Check the browser console for errors
   - Verify your database schema was created correctly
   - Check Row Level Security policies

### Getting Help

- Check the [Supabase Documentation](https://supabase.com/docs)
- Review the browser console for error messages
- Check the Network tab for failed API calls

## Next Steps

1. Customize the database schema for your specific needs
2. Add more sophisticated tracking features
3. Implement admin dashboard for managing shipments
4. Add email notifications for tracking updates
5. Deploy to production with proper environment variables
