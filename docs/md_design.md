## Supabase

Set up the Supabase project and database schema for shooting game:

SUPABASE CONFIGURATION with Supabase AI

1. Connect to my Supabase account

2. Update sg-next project (save project URL and anon key)

3. Set up database tables (DO NOT create users table – use auth.users):

- players:
  id (uuid, primary key, default gen_random_uuid())
  user_id (uuid, foreign key to auth.users(id))
  logo_url (text, nullable)
  sg_word_or_sentence (text, not null, default 'word')
  sg_current_sentence_post_id_for_REST_API (uuid, foreign key to post_id)
  sg_current_word_post_id_for_REST_API (uuid, foreign key to post_id)
  sg_your_native_language (text, not null, default 'zh')
  sg_tts (text, not null, default 'google')
  sg_current_post (uuid, foreign key to post_id)
  sg_user_token (text, nullable)
  created_at (timestamp, default now())
  updated_at (timestamp, default now())

- posts
  id (uuid, primary key, default gen_random_uuid())
  user_id (uuid, foreign key to auth.users(id))
  title (text, not null)
  content (text, nullable)
  sg_word_or_sentence (text, not null, default 'word')
  sg_done_times (integer, not null, default 0)
  created_at (timestamp, default now())
  updated_at (timestamp, default now())

4. Configure file storage:

- create 'player-logos' bucket
- set bucket to public for logo access
- configure upload policies (authenticated users can upload)
- set up image optimization/resizing if needed

IMPORTANT: Use auth.users table for user management. Reference auth.users(id) as foreign key for user_id in players table. Output the summary into a file called "supabase.md" in the project directory

## Next JS API

Let's create a NextJS project and focus the backend feature for now

STACK: NextJS, graphQL (apollo server / client), Supabase JS client

ENDPOINTS: I described them as REST API, but please convert them to graphQL

1.

- GET / - Welcome message
- GET /api/health - Health check endpoint listing all routes

1. Post Management

- GET /api/posts/:userId - Get all user posts
- POST /api/posts - Create new post
- PUT /api/posts/:id - Update post
- DELETE /api/posts/:id - Delete post

1. File Upload:

- POST /api/upload/logo - Upload player logo to Supabase storage
- Return public URL for frontend use
- Validate file types (JPG, PNG, WebP)
- Handle file size limits

AUTHENTICATION:

- Use Supabase auth.users for user identification
- Validate user tockens from frontend
- Ensure users can only access their own data
- Integrate with RLS policies

DELIVERABLE:

- Working Nexjs+GraphQL server
- ALL API endpoints functional and tested locally
- Logo upload functionality working with Supabase storage
- Proper error handling and validation
- CORS configured for local frontend access
- Documentation of all API endpoints for frontend integration

COORDINATION: Provide complete API documentation with endpoints, request/response formats, and example usage for Frontend Developer.

## Next JS Frontend

I've manually tested the APIs, they already worked. Let's based on md_API_DOCUMENTATION.md, continue to make the frontend feature:

STACK: nextjs (already in current folder), Tailwind CSS 3, Shadcn UI, Supabase client

AUTHENTICATION FEATURES:

- Login page using shadcn Form, Input, and Button components
- Signup page with shadcn form components
- User context/state management using Supabase auth.users
- Logout functionality in header using shadcn Button

SUPABASE AUTH INTEGRATION:

- Use Supabase auth.users table for user management (do NOT create custom users table)
- Get user ID from auth.user() for all database operations
- Handle auth state changes and user sessions
- Implement proper auth guards for protected routes

DASHBOARD AFTER LOGIN:

- In DASHBOARD page we need 4 major cards:
  -- 1. book upload: through this card user can upload the book csv file
  -- 2. books index: list all books, and after hit the books, open this book in a nice popup to show the word list(currently it opens a new page, I don't want this behaviour any more)
  -- 3. ranking: this card show the ranking based on user's score, set up score db collections in firestore
  -- 4. games entry, use big icon button (not sure if we have such component in shadcn, if not, build fancy icon button in html e.g <div>)

Styling:

- Set [Orbitron](https://fonts.google.com/?query=Orbitron) as the default font family in tailwind config
- Light theme throughout using shadcn's light mode system
- Use shadcn's design tokens for consistent spacing and colors
- Professional game app aesthetic using shadcn components and html/css if needed
- Clean, modern light theme (white/gray-50 backgournds, gray-900 text)
- Responsive layout with mobile-first approach

Deliverable: Working authentication flow with clean shadcn UI components in light theme. Should be abel to demo signup/login/logout cycle with a basic app shell using shadcn navigation components.

## 1. upload csv file

Complete the upload book card feature in dashboard

- Validate file types (CSV, TXT)
- The csv format will be like this sample
  word,sentence
  ...
  for example:

```
what,what is a test
girl,good girl
```

- upload the file successfully will call the graphQL CreatePost endpoint
- the title will be the full filename of the uploaded file, e.g. wordbook.csv
- the content will be a serialized JSON string, for example, the above sample will general a serialized JSON like
  [
  {
  "word": "what",
  "word_in_native_language": "什么",
  "sentence": "what is a test",
  "sentence_in_native_language": "什么是测试"
  },
  {
  "word": "girl",
  "word_in_native_language": "女孩",
  "sentence": "good girl",
  "sentence_in_native_language": "好女孩"
  }
  ]

- please note we have word_in_native_language and sentence_in_native_language in the structure, these 2 fields we'll need to call Google Cloud Translate API first, then get the translation

DELIVERABLE:

- upload file in dashboard, in supafire sg-next db, we'll see there is a new row created in posts table
- have desired serialized JSON in the content field

## 2. Books Library list

Complete book library card feature in dashboard (books-library-card.tsx)

- List all posts owned by the current user by calling the graphQL posts query
- in each posts list all word + sentence + dummy image
- Use shadcn's design tokens for consistent spacing and colors

## 3.

Hit 'Upload Book' button, currently I need to manually refresh the page to show the new post in the Books Library section, can we automatically see the new post

- this image is searched by custom search google api e.g.
  const url = `https://www.googleapis.com/customsearch/v1?start=1&num=1&key=${google_api_key}&cx=${custom_search_cx}&searchType=image&imgSize=large&q=${encodeURIComponent(
  word
)}`;

## 4.

In books-library-card.tsx

- add a delete icon for each post card on the right, top corner
- hit delete icon will call graphQL remove this post from db, e.g. call Mutation.deletePost
- in each word card, click the image will popup a fancy modal, on which includes 9 images by using the customsearch api, e.g.
  https://www.googleapis.com/customsearch/v1?start=1&num=9&key=AIzaSyDhSPErqY29GpIKJaydpbzPmszuequWors&cx=005357025438319005378:47442hllu9g&searchType=image&imgSize=large&q=word
- on the modal, we need pagination feature, for example, hit next page will load next 9 images
- we need add a fancy hover effect on each image
- select one image will update the post content accordingly (by updating the serialized Json with the new image url ) e.g. call Mutation.updatePost

## 5.

- on Dashboard > Books Library section, allow user to select one single post, if it's selected, the background turn to green, also add hover effect for post
- on Dashboard > Vocabulary Games section, hit Start Playing button, with launch the game, with the select post data above, if not post selected, warn the user

DELIVERABLE: can choose any post and use its data to play the game

## 6.

update SUPABASE CONFIGURATION with Supabase AI
add one column to players table:
score (integer, not null, default 0)

## 7.

add graphQL code so we can query / update player's score
DELIVERABLE: we can query / update any player's score in player table, show me how can I test them in postman

Complete game score Leaderboard feature

- after a user finish all words (e.g. after call onFireworks();),

## 8.

add Unit Tests for current projects — with good coverage, using Jest + React Testing Library, please run the test after adding them, until all of them pass
