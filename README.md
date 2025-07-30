# SG-Next

A game for practicing and improving your vocabulary, built on NextJS + GraphQL + Supabase backend solution with authentication

## Tech Stack

- **Framework:** Next.js 15
- **API:** GraphQL with Apollo Server
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Language:** TypeScript
- **Styling:** Tailwind CSS

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret
```

### 3. Database Setup

1. Create a new Supabase project
2. Go to the SQL Editor in your Supabase dashboard
3. Run the SQL script from `database/setup.sql`

### 4. Start

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## API Endpoints

### REST Endpoints

- `GET /` - Welcome page
- `GET /api/health` - Health check and route listing
- `POST /api/upload/logo` - File upload for logos

### GraphQL Endpoint

- `POST /api/graphql` - Main GraphQL endpoint

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── graphql/        # GraphQL endpoint
│   │   ├── health/         # Health check
│   │   └── upload/         # File upload
│   └── page.tsx           # Welcome page
└── lib/
    ├── graphql/           # Schema & resolvers
    ├── auth.ts            # Authentication
    └── supabase.ts        # Database client
```

## Testing

Run the automated test suite:

```bash
npm run test-api
```

This tests all endpoints and ensures the API is working correctly.

## TODO

remove useless image URL in next.config.ts

- unit tests
- responsive
- a11y
- e2e tests (TBD)
- document
- DB schema
- Postman collection

## Supabase

https://supabase.com/dashboard/project/sdrtsobgmkizpxhkoohq
