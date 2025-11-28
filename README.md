# Pakistani Grocery App

A mobile-first grocery application built with React, Tailwind CSS, and Supabase.

## Features

- **User Authentication**: Sign up, Sign in, Sign out (Supabase Auth).
- **Product Catalog**: Browse products by category, search, and filter.
- **Shopping Cart**: Add items, update quantities, remove items. Persists in LocalStorage.
- **Checkout**: Address form, Payment method selection (Stripe Test / COD), Order creation.
- **Admin Panel**: Protected route for Admins to manage products (CRUD) and view orders.
- **Image Upload**: Upload product images to Supabase Storage.
- **Responsive Design**: Mobile-first UI using Tailwind CSS.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS
- **Backend**: Supabase (Postgres, Auth, Storage)
- **State Management**: React Context API (`AuthContext`, `CartContext`)
- **Routing**: React Router DOM

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository_url>
cd grocery_app_new
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup (Supabase)

1.  Go to your Supabase project dashboard.
2.  Open the **SQL Editor**.
3.  Run the contents of `supabase_schema.sql` to create tables and policies.
4.  Run the contents of `place_order_rpc.sql` to create the order placement function.

### 5. Create Admin User

1.  Sign up a new user in the app or via Supabase Auth dashboard.
2.  Go to the **Table Editor** -> `profiles` table.
3.  Find the user you just created and change their `role` from `customer` to `admin`.

### 6. Run the Application

```bash
npm run dev
```

## Deployment

1.  Push your code to GitHub.
2.  Import the project into Vercel.
3.  Add the Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in Vercel project settings.
4.  Deploy!

## Testing Payment Flow

- Select "Credit Card (Stripe)" at checkout.
- Since this is a test integration, no actual payment is processed, but the UI simulates the flow.
- For "Cash on Delivery", the order is placed immediately with status 'pending'.

## License

MIT
