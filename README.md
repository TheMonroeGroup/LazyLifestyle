# Lazy Lifestyle

A lifestyle publication, affiliate storefront, and community platform co-founded by AyJay Monroe and Katherine.

## Stack
Next.js App Router · TypeScript · Tailwind CSS · Supabase · Square · Vercel

## Local setup
1. Copy `.env.example` to `.env.local` and fill in Supabase credentials.
2. Run the SQL in `supabase/schema.sql` in the Supabase SQL editor.
3. Install dependencies with `npm install`.
4. Run `npm run dev`.

Square checkout and AdSense remain disabled until their credentials and production settings are configured. Never expose the Supabase service-role key or Square access token in browser code.

## Admin bootstrap
Create the first user through Supabase Auth, then set that user's profile role to `admin` using the Supabase SQL editor from a trusted project-owner session. Do not expose role elevation to public clients.

## Deployment
Import this repository into Vercel, add the environment variables from `.env.example`, connect the Supabase project, and deploy. Set Square to sandbox until end-to-end tests pass.
