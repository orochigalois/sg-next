# SG-Next GraphQL API

A powerful NextJS + GraphQL + Supabase backend solution with authentication, post management, and file upload capabilities.

## Features

- 🚀 **GraphQL API** with Apollo Server
- 🔐 **Authentication** with Supabase Auth
- 📁 **File Upload** to Supabase Storage
- 🛡️ **Row Level Security (RLS)** for data protection
- ✅ **Type Safety** with TypeScript
- 🧪 **API Testing** with automated test suite
- 📚 **Complete Documentation** for frontend integration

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

### 4. Start the Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### 5. Test the API

```bash
npm run test-api
```

## API Endpoints

### REST Endpoints

- `GET /` - Welcome page
- `GET /api/health` - Health check and route listing
- `POST /api/upload/logo` - File upload for logos

### GraphQL Endpoint

- `POST /api/graphql` - Main GraphQL endpoint

## Key Features

### Authentication

All protected endpoints require JWT tokens from Supabase authentication.

### Post Management

- Create, read, update, delete posts
- User-scoped access with RLS
- Automatic timestamps

### File Upload

- Secure logo uploads to Supabase Storage
- File type and size validation
- Automatic file naming

### Security

- Row Level Security (RLS)
- JWT token validation
- User data isolation
- File upload restrictions

## Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for:

- Complete API reference
- GraphQL schema
- Request/response examples
- Frontend integration guides
- Testing instructions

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

## Frontend Integration

The API is designed to work seamlessly with React/Next.js frontends using Apollo Client. See the documentation for setup examples and usage patterns.

## TODO

remove useless image URL in next.config.ts

- unit tests
- responsive
- a11y
- e2e tests (TBD)
- document
- DB schema
- Postman collection
