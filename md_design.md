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
sg_current_post  (uuid, foreign key to post_id)
sg_user_token  (text, nullable)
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
Based on current codebase, let's make a cool game for children to practise their vacabulary by typing the wording
but for now we can leave the acutally game part and focus on building the following


Authentication features:
- Redo the current index page, use default Login/Signup page instead
- Login page using shadcn Form, Input, and Button components
- Signup page with shadcn form components
- Using firestore as the backend(as you can see currently we already have the users collection)
- Logout functionality in header using shadcn Button
- Landing page with shadcn Card components for features
- In Landing page we need 4 major cards:
-- 1. book upload: through this card user can upload the book csv file
-- 2. books index: list all books, and after hit the books, open this book in a nice popup to show the word list(currently it opens a new page, I don't want this behaviour any more)
-- 3. ranking: this card show the ranking based on user's score, set up score db collections in firestore
-- 4. games entry, use big icon button (not sure if we have such component in shadcn, if not, build fancy icon button in html e.g <div>)

Styling:
- Set Orbitron as the default font family in tailwind config
- Light theme throughout using shadcn's light mode system
- Orbitron font family
- Use shadcn's design tokens for consistent spacing and colors
- Professional game app aesthetic using shadcn components and html/css if needed
- Clean, modern light theme (white/gray-50 backgournds, gray-900 text)
- Responsive layout with mobile-first approach

Deliverable: Working authentication flow with clean shadcn UI components in light theme. Should be abel to demo signup/login/logout cycle with a basic app shell using shadcn navigation components.

