import { gql } from 'graphql-tag'

export const typeDefs = gql`
  type User {
    id: ID!
    email: String!
    created_at: String!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    user_id: String!
    created_at: String!
    updated_at: String!
  }

  type UploadResponse {
    url: String!
    message: String!
  }

  type HealthCheck {
    status: String!
    timestamp: String!
    routes: [String!]!
  }

  type WelcomeMessage {
    message: String!
    timestamp: String!
  }

  input CreatePostInput {
    title: String!
    content: String!
  }

  input UpdatePostInput {
    title: String
    content: String
  }

  type Query {
    # Welcome and health endpoints
    welcome: WelcomeMessage!
    health: HealthCheck!
    
    # Post queries
    posts(userId: String!): [Post!]!
    post(id: String!): Post
  }

  type Mutation {
    # Post mutations
    createPost(input: CreatePostInput!): Post!
    updatePost(id: String!, input: UpdatePostInput!): Post!
    deletePost(id: String!): Boolean!
    
    # File upload
    uploadLogo(file: Upload!): UploadResponse!
  }

  scalar Upload
`
