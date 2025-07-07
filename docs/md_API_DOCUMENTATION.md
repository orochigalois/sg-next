# SG-Next GraphQL API Documentation

## Overview

This is a comprehensive GraphQL API built with Next.js, Apollo Server, and Supabase. It provides authentication, post management, and file upload capabilities.

**Base URL:** `http://localhost:3000`

## Authentication

All protected endpoints require a JWT token from Supabase authentication.

### Headers
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

## Endpoints

### 1. Welcome Message
- **URL:** `GET /`
- **Description:** Returns a welcome page
- **Authentication:** Not required

### 2. Health Check
- **URL:** `GET /api/health`
- **Description:** Returns API health status and available routes
- **Authentication:** Not required

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "message": "SG-Next GraphQL API is running",
  "routes": ["..."],
  "endpoints": {
    "graphql": "/api/graphql",
    "upload": "/api/upload/logo",
    "health": "/api/health"
  },
  "version": "1.0.0",
  "stack": {
    "framework": "Next.js",
    "api": "GraphQL (Apollo Server)",
    "database": "Supabase",
    "auth": "Supabase Auth",
    "storage": "Supabase Storage"
  }
}
```

### 3. GraphQL Endpoint
- **URL:** `POST /api/graphql`
- **Description:** Main GraphQL endpoint for all queries and mutations
- **Authentication:** Required for protected operations

## GraphQL Schema

### Types

#### User
```graphql
type User {
  id: ID!
  email: String!
  created_at: String!
}
```

#### Post
```graphql
type Post {
  id: ID!
  title: String!
  content: String!
  user_id: String!
  created_at: String!
  updated_at: String!
}
```

#### UploadResponse
```graphql
type UploadResponse {
  url: String!
  message: String!
}
```

#### HealthCheck
```graphql
type HealthCheck {
  status: String!
  timestamp: String!
  routes: [String!]!
}
```

#### WelcomeMessage
```graphql
type WelcomeMessage {
  message: String!
  timestamp: String!
}
```

### Inputs

#### CreatePostInput
```graphql
input CreatePostInput {
  title: String!
  content: String!
}
```

#### UpdatePostInput
```graphql
input UpdatePostInput {
  title: String
  content: String
}
```

## GraphQL Operations

### Queries

#### 1. Welcome Message
```graphql
query {
  welcome {
    message
    timestamp
  }
}
```

**Response:**
```json
{
  "data": {
    "welcome": {
      "message": "Welcome to SG-Next GraphQL API!",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### 2. Health Check
```graphql
query {
  health {
    status
    timestamp
    routes
  }
}
```

**Response:**
```json
{
  "data": {
    "health": {
      "status": "OK",
      "timestamp": "2024-01-01T00:00:00.000Z",
      "routes": [
        "Query.welcome",
        "Query.health",
        "Query.posts",
        "Query.post",
        "Mutation.createPost",
        "Mutation.updatePost",
        "Mutation.deletePost",
        "Mutation.uploadLogo"
      ]
    }
  }
}
```

#### 3. Get User Posts
```graphql
query GetUserPosts($userId: String!) {
  posts(userId: $userId) {
    id
    title
    content
    user_id
    created_at
    updated_at
  }
}
```

**Variables:**
```json
{
  "userId": "user-uuid-here"
}
```

**Response:**
```json
{
  "data": {
    "posts": [
      {
        "id": "post-uuid",
        "title": "My First Post",
        "content": "This is the content of my first post",
        "user_id": "user-uuid",
        "created_at": "2024-01-01T00:00:00.000Z",
        "updated_at": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

#### 4. Get Single Post
```graphql
query GetPost($id: String!) {
  post(id: $id) {
    id
    title
    content
    user_id
    created_at
    updated_at
  }
}
```

**Variables:**
```json
{
  "id": "post-uuid-here"
}
```

### Mutations

#### 1. Create Post
```graphql
mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    id
    title
    content
    user_id
    created_at
    updated_at
  }
}
```

**Variables:**
```json
{
  "input": {
    "title": "My New Post",
    "content": "This is the content of my new post"
  }
}
```

**Response:**
```json
{
  "data": {
    "createPost": {
      "id": "new-post-uuid",
      "title": "My New Post",
      "content": "This is the content of my new post",
      "user_id": "user-uuid",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### 2. Update Post
```graphql
mutation UpdatePost($id: String!, $input: UpdatePostInput!) {
  updatePost(id: $id, input: $input) {
    id
    title
    content
    user_id
    created_at
    updated_at
  }
}
```

**Variables:**
```json
{
  "id": "post-uuid-here",
  "input": {
    "title": "Updated Post Title",
    "content": "Updated content"
  }
}
```

#### 3. Delete Post
```graphql
mutation DeletePost($id: String!) {
  deletePost(id: $id)
}
```

**Variables:**
```json
{
  "id": "post-uuid-here"
}
```

**Response:**
```json
{
  "data": {
    "deletePost": true
  }
}
```

### 4. File Upload Endpoint

#### REST API Upload
- **URL:** `POST /api/upload/logo`
- **Content-Type:** `multipart/form-data`
- **Authentication:** Required

**Request:**
```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch('/api/upload/logo', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

**Response:**
```json
{
  "url": "https://your-supabase-url.supabase.co/storage/v1/object/public/logos/user-id-timestamp.png",
  "message": "Logo uploaded successfully",
  "filename": "user-id-timestamp.png"
}
```

**File Constraints:**
- **Allowed types:** JPG, PNG, WebP
- **Max size:** 5MB
- **Naming:** Files are automatically renamed to `{user_id}-{timestamp}.{extension}`

## Error Handling

### GraphQL Errors
```json
{
  "errors": [
    {
      "message": "Authentication required",
      "locations": [{"line": 2, "column": 3}],
      "path": ["posts"]
    }
  ],
  "data": null
}
```

### REST API Errors
```json
{
  "error": "Invalid file type. Only JPG, PNG, and WebP are allowed."
}
```

## Client Setup Examples

### Apollo Client Setup
```javascript
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:3000/api/graphql',
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('supabase_token');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    }
  }
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache()
});
```

### Example Usage with React
```javascript
import { useQuery, useMutation } from '@apollo/client';
import { gql } from '@apollo/client';

const GET_POSTS = gql`
  query GetUserPosts($userId: String!) {
    posts(userId: $userId) {
      id
      title
      content
      created_at
      updated_at
    }
  }
`;

const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      title
      content
      created_at
    }
  }
`;

function PostsComponent({ userId }) {
  const { loading, error, data } = useQuery(GET_POSTS, {
    variables: { userId }
  });

  const [createPost] = useMutation(CREATE_POST, {
    refetchQueries: [{ query: GET_POSTS, variables: { userId } }]
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      {data.posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}
```

## Environment Setup

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret
```

## Database Setup

1. Run the SQL script in `database/setup.sql` in your Supabase SQL editor
2. This will create the posts table and set up RLS policies
3. It will also create the logos storage bucket with proper permissions

## Testing

### GraphQL Playground
Visit `http://localhost:3000/api/graphql` to access the GraphQL playground for testing queries and mutations.

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Upload Test
```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@path/to/your/image.png" \
  http://localhost:3000/api/upload/logo
```

## Security Features

1. **Row Level Security (RLS):** Users can only access their own posts
2. **JWT Authentication:** All protected routes require valid Supabase JWT tokens
3. **File Validation:** Strict file type and size validation for uploads
4. **CORS Configuration:** Configured for local development
5. **User Isolation:** All operations are scoped to the authenticated user

## CORS Configuration

The API is configured to accept requests from frontend applications. For production, update the CORS settings in the GraphQL server configuration.
