# AutoTestGen AI

AutoTestGen AI is a production-ready SaaS starter that scans a web page URL, analyzes the DOM, and generates automated test suites for Selenium, Playwright, and Cypress.

## Stack

- Next.js App Router
- Supabase auth and database
- TailwindCSS
- ShadCN-style UI components
- Monaco Editor
- Vercel-ready deployment

## Features

- Landing page with hero, problem, features, workflow, and CTA
- Email/password auth via Supabase
- Protected dashboard, results, and profile routes
- URL scanner that parses HTML and detects buttons, inputs, forms, links, dropdowns, and navigation
- Test generation for Playwright, Selenium, and Cypress
- Monaco code editor for generated results
- Copy, download, regenerate, login, signup, and logout interactions
- Seeded demo data for first-visit polish
- Demo fallback mode when Supabase keys are not configured

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DEMO_USER_EMAIL=demo@autotestgen.ai
DEMO_USER_PASSWORD=DemoPass123!
```

`SUPABASE_SERVICE_ROLE_KEY` is only required for `npm run seed`.

## Local Development

```bash
npm install
npm run dev
```

Production commands:

```bash
npm run build
npm run start
```

## Supabase Setup

Run the SQL files in order:

1. `supabase/schema.sql`
2. `supabase/seed.sql`

Or use the TypeScript seed script:

```bash
npm run seed
```

The SQL/schema creates:

- `users`
- `projects`
- `scans`
- `generated_tests`

Each scan stores:

- `url`
- `detected_elements`
- `framework`
- `language`
- `created_at`

Generated test records store the generated code and summary for the results page.

## App Routes

- `/` landing page
- `/login` login page
- `/signup` signup page
- `/dashboard` protected SaaS dashboard
- `/results` generated code results page
- `/profile` user profile and usage stats

## Notes

- When Supabase keys are missing, login/signup use a demo session cookie so the app is still fully explorable.
- The URL scanner uses live HTML when possible and falls back to a synthetic DOM sample if a site blocks requests.
- The UI is dark-mode-first and optimized for desktop and mobile.
