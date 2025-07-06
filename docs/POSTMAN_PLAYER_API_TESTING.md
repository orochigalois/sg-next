# Testing Player Score APIs with Postman

This guide shows how to test the player score GraphQL APIs using Postman.

## Prerequisites

1. Have your Next.js app running locally (`npm run dev`)
2. Have Postman installed
3. Have a valid user account and authentication token

## Authentication Setup

### 1. Get Authentication Token

First, you need to get a valid Supabase authentication token. You can do this by:

1. **Login through your app's UI** and check the browser's developer tools
2. **Use Supabase client directly** in browser console:
   ```javascript
   // In browser console on your app
   const { data } = await supabase.auth.getSession()
   console.log(data.session.access_token)
   ```

### 2. Set Up Postman Environment

1. Create a new Environment in Postman called "SG-Next Local"
2. Add these variables:
   - `base_url`: `http://localhost:3000`
   - `auth_token`: `YOUR_SUPABASE_ACCESS_TOKEN`

## GraphQL Endpoint

**URL:** `{{base_url}}/api/graphql`
**Method:** POST
**Headers:**
```
Content-Type: application/json
Authorization: Bearer {{auth_token}}
```

## API Tests

### 1. Query All Players (Leaderboard)

**Purpose:** Get all players ordered by score (highest first)

```graphql
query GetAllPlayers {
  players {
    id
    user_id
    score
    sg_word_or_sentence
    sg_your_native_language
    created_at
    updated_at
  }
}
```

**Postman Body (JSON):**
```json
{
  "query": "query GetAllPlayers { players { id user_id score sg_word_or_sentence sg_your_native_language created_at updated_at } }"
}
```

### 2. Query Specific Player by ID

**Purpose:** Get a specific player's information

```graphql
query GetPlayer($id: String!) {
  player(id: $id) {
    id
    user_id
    score
    logo_url
    sg_word_or_sentence
    sg_your_native_language
    sg_tts
    created_at
    updated_at
  }
}
```

**Postman Body (JSON):**
```json
{
  "query": "query GetPlayer($id: String!) { player(id: $id) { id user_id score logo_url sg_word_or_sentence sg_your_native_language sg_tts created_at updated_at } }",
  "variables": {
    "id": "REPLACE_WITH_ACTUAL_PLAYER_ID"
  }
}
```

### 3. Query Player by User ID

**Purpose:** Get a player's information by their user ID

```graphql
query GetPlayerByUserId($userId: String!) {
  playerByUserId(userId: $userId) {
    id
    user_id
    score
    sg_word_or_sentence
    sg_your_native_language
    created_at
    updated_at
  }
}
```

**Postman Body (JSON):**
```json
{
  "query": "query GetPlayerByUserId($userId: String!) { playerByUserId(userId: $userId) { id user_id score sg_word_or_sentence sg_your_native_language created_at updated_at } }",
  "variables": {
    "userId": "REPLACE_WITH_ACTUAL_USER_ID"
  }
}
```

### 4. Create New Player

**Purpose:** Create a new player record

```graphql
mutation CreatePlayer($input: CreatePlayerInput!) {
  createPlayer(input: $input) {
    id
    user_id
    score
    sg_word_or_sentence
    sg_your_native_language
    sg_tts
    created_at
  }
}
```

**Postman Body (JSON):**
```json
{
  "query": "mutation CreatePlayer($input: CreatePlayerInput!) { createPlayer(input: $input) { id user_id score sg_word_or_sentence sg_your_native_language sg_tts created_at } }",
  "variables": {
    "input": {
      "sg_word_or_sentence": "word",
      "sg_your_native_language": "zh",
      "sg_tts": "google"
    }
  }
}
```

### 5. Update Player Score (Specific Mutation)

**Purpose:** Update only the score of a specific player

```graphql
mutation UpdatePlayerScore($id: String!, $score: Int!) {
  updatePlayerScore(id: $id, score: $score) {
    id
    user_id
    score
    updated_at
  }
}
```

**Postman Body (JSON):**
```json
{
  "query": "mutation UpdatePlayerScore($id: String!, $score: Int!) { updatePlayerScore(id: $id, score: $score) { id user_id score updated_at } }",
  "variables": {
    "id": "REPLACE_WITH_ACTUAL_PLAYER_ID",
    "score": 1500
  }
}
```

### 6. Update Player (General Update)

**Purpose:** Update multiple fields of a player including score

```graphql
mutation UpdatePlayer($id: String!, $input: UpdatePlayerInput!) {
  updatePlayer(id: $id, input: $input) {
    id
    user_id
    score
    sg_word_or_sentence
    sg_your_native_language
    updated_at
  }
}
```

**Postman Body (JSON):**
```json
{
  "query": "mutation UpdatePlayer($id: String!, $input: UpdatePlayerInput!) { updatePlayer(id: $id, input: $input) { id user_id score sg_word_or_sentence sg_your_native_language updated_at } }",
  "variables": {
    "id": "REPLACE_WITH_ACTUAL_PLAYER_ID",
    "input": {
      "score": 2000,
      "sg_word_or_sentence": "sentence",
      "sg_your_native_language": "en"
    }
  }
}
```

### 7. Delete Player

**Purpose:** Delete a player record

```graphql
mutation DeletePlayer($id: String!) {
  deletePlayer(id: $id)
}
```

**Postman Body (JSON):**
```json
{
  "query": "mutation DeletePlayer($id: String!) { deletePlayer(id: $id) }",
  "variables": {
    "id": "REPLACE_WITH_ACTUAL_PLAYER_ID"
  }
}
```

## Testing Workflow

### Step 1: Test Health Check
First, verify the API is working:

```json
{
  "query": "query { health { status timestamp routes } }"
}
```

### Step 2: Create a Player (if needed)
If you don't have a player record, create one using the CreatePlayer mutation.

### Step 3: Query Players
Use the GetAllPlayers query to see all players and get player IDs.

### Step 4: Update Scores
Use either UpdatePlayerScore or UpdatePlayer to modify scores.

### Step 5: Verify Changes
Query the players again to verify the score updates.

## Expected Responses

### Success Response Example:
```json
{
  "data": {
    "players": [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "user_id": "auth_user_id_here",
        "score": 1500,
        "sg_word_or_sentence": "word",
        "sg_your_native_language": "zh",
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-01-01T00:00:00Z"
      }
    ]
  }
}
```

### Error Response Example:
```json
{
  "errors": [
    {
      "message": "Player not found",
      "locations": [{"line": 2, "column": 3}],
      "path": ["player"]
    }
  ]
}
```

## Common Issues

1. **Authentication Error**: Make sure your Bearer token is valid and not expired
2. **Player Not Found**: Ensure the player ID exists in the database
3. **Access Denied**: Check that your user has permission to access/modify the player record
4. **Invalid Score**: Score must be a valid integer

## Getting Player IDs

To get actual player IDs for testing:

1. Run the GetAllPlayers query first
2. Copy the `id` values from the response
3. Use these IDs in subsequent queries that require a player ID parameter
