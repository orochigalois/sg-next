'use client';

import { GraphQLClient } from 'graphql-request';
import { gql } from 'graphql-tag';

export interface Post {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface VocabularyEntry {
  word: string;
  word_in_native_language: string;
  sentence: string;
  sentence_in_native_language: string;
  image_url?: string;
}

// Determine API endpoint based on client vs server
const endpoint =
  typeof window !== 'undefined'
    ? `${window.location.origin}/api/graphql`
    : '/api/graphql'; // fallback for server use

// Default GraphQL client (unauthenticated)
export const graphqlClient = new GraphQLClient(endpoint);

// =====================
// GraphQL Queries/Mutations
// =====================

export const DELETE_POST = gql`
  mutation DeletePost($id: String!) {
    deletePost(id: $id)
  }
`;

export const UPDATE_POST = gql`
  mutation UpdatePost($id: String!, $input: UpdatePostInput!) {
    updatePost(id: $id, input: $input) {
      id
      title
      content
      updated_at
    }
  }
`;

export const GET_POSTS = gql`
  query GetPosts($userId: String!) {
    posts(userId: $userId) {
      id
      title
      content
      created_at
      updated_at
    }
  }
`;

// =====================
// Mutation Functions
// =====================

/**
 * Delete post by ID
 */
export async function deletePost(id: string, accessToken: string): Promise<void> {
  const client = new GraphQLClient(endpoint, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  await client.request(DELETE_POST, { id });
}

/**
 * Update post by ID
 * Provide only the fields you want to update (title or content)
 */
export async function updatePost(
  id: string,
  input: { title?: string; content?: string },
  accessToken: string
): Promise<Post> {
  const client = new GraphQLClient(endpoint, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await client.request<{ updatePost: Post }>(UPDATE_POST, { id, input });
  return data.updatePost;
}

// =====================
// Data Parsers
// =====================

/**
 * Fetch posts for the authenticated user
 * Requires a Supabase access token
 */
export async function fetchUserPosts(userId: string, accessToken: string): Promise<Post[]> {
  const client = new GraphQLClient(endpoint, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await client.request<{ posts: Post[] }>(GET_POSTS, { userId });
  return data.posts;
}

/**
 * Parse JSON-encoded vocabulary content from post
 */
export function parseVocabularyContent(content: string): VocabularyEntry[] {
  try {
    return JSON.parse(content);
  } catch (error) {
    console.error('Failed to parse vocabulary content:', error);
    return [];
  }
}
