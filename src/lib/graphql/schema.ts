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

  type Player {
    id: ID!
    user_id: String!
    logo_url: String
    sg_word_or_sentence: String!
    sg_current_sentence_post_id_for_REST_API: String
    sg_current_word_post_id_for_REST_API: String
    sg_your_native_language: String!
    sg_tts: String!
    sg_current_post: String
    sg_user_token: String
    score: Int!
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

  input CreatePlayerInput {
    logo_url: String
    sg_word_or_sentence: String
    sg_current_sentence_post_id_for_REST_API: String
    sg_current_word_post_id_for_REST_API: String
    sg_your_native_language: String
    sg_tts: String
    sg_current_post: String
    sg_user_token: String
  }

  input UpdatePlayerInput {
    logo_url: String
    sg_word_or_sentence: String
    sg_current_sentence_post_id_for_REST_API: String
    sg_current_word_post_id_for_REST_API: String
    sg_your_native_language: String
    sg_tts: String
    sg_current_post: String
    sg_user_token: String
    score: Int
  }

  type Query {
    # Welcome and health endpoints
    welcome: WelcomeMessage!
    health: HealthCheck!
    
    # Post queries
    posts(userId: String!): [Post!]!
    post(id: String!): Post
    
    # Player queries
    players: [Player!]!
    player(id: String!): Player
    playerByUserId(userId: String!): Player
  }

  type Mutation {
    # Post mutations
    createPost(input: CreatePostInput!): Post!
    updatePost(id: String!, input: UpdatePostInput!): Post!
    deletePost(id: String!): Boolean!
    
    # Player mutations
    createPlayer(input: CreatePlayerInput!): Player!
    updatePlayer(id: String!, input: UpdatePlayerInput!): Player!
    updatePlayerScore(id: String!, score: Int!): Player!
    deletePlayer(id: String!): Boolean!
    
    # File upload
    uploadLogo(file: Upload!): UploadResponse!
  }

  scalar Upload
`
