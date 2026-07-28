# Personal Blog API 📝

<!-- Replace OWNER/REPO with your GitHub "username/repository" once the repo is pushed. -->
[![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/OWNER/REPO/actions/workflows/ci.yml)

A comprehensive RESTful API for a blogging platform built with **Node.js**, **Express**, and **MongoDB**. This project includes user authentication, blog post management, comments, and categories with full Swagger documentation.

## Continuous Integration (How CI works here) ⚙️

Every **push to `main`** and every **pull request targeting `main`** runs the pipeline in [`.github/workflows/ci.yml`](.github/workflows/ci.yml). It has three jobs that run in strict order — each one only starts if the previous one passed:

1. **Install & Lint** — installs dependencies with `npm ci` and runs ESLint (`npm run lint`).
2. **Test** (`needs: install-and-lint`) — runs the Jest + Supertest suite (`npm test`).
3. **Build** (`needs: test`) — packages the app with `npm run build` (`npm pack`) and uploads the resulting `.tgz` as a downloadable build artifact.

Dependencies are cached (`cache: 'npm'`) so repeat runs are fast, and every Action is pinned to a version (no `@latest`). Because `main` is branch-protected, all three checks must be green before a PR can merge. A separate weekly workflow ([`security-audit.yml`](.github/workflows/security-audit.yml)) runs `npm audit`.

Run the same checks locally before pushing:

```bash
npm ci        # clean install
npm run lint  # ESLint
npm test      # Jest + Supertest
npm run build # produce the deployable .tgz
```

## Features ✨

- **User Authentication**: Register and login with JWT tokens
- **Blog Posts**: Create, read, update, and delete blog posts
- **Comments**: Add comments to blog posts
- **Categories**: Organize posts with categories and tags
- **View Counter**: Track the number of views for each post
- **API Documentation**: Interactive Swagger UI for testing endpoints
- **Data Validation**: Comprehensive input validation
- **Authorization**: Role-based access control for post/comment management

## Project Structure 📁

```
blog-posts-app/
├── src/
│   ├── config/
│   │   ├── database.js          # MongoDB connection
│   │   └── swagger.js            # Swagger configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── postController.js     # Post management logic
│   │   ├── commentController.js  # Comment management logic
│   │   └── categoryController.js # Category management logic
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Post.js               # Post schema
│   │   ├── Comment.js            # Comment schema
│   │   └── Category.js           # Category schema
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── postRoutes.js         # Post endpoints
│   │   ├── commentRoutes.js      # Comment endpoints
│   │   └── categoryRoutes.js     # Category endpoints
│   └── server.js                 # Main server file
├── .env                          # Environment variables
├── .gitignore                    # Git ignore file
└── package.json                  # Project dependencies
```

## Prerequisites 📋

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally on port 27017)

## Installation 🚀

### 1. Clone/Navigate to Project
```bash
cd "d:\My personal dev journey\blog-posts-app"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
The `.env` file is already created with default settings:
```
MONGODB_URI=mongodb://localhost:27017/personal-blog-api
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

### 4. Make Sure MongoDB is Running
```bash
# On Windows (if MongoDB is installed as a service, it should auto-start)
# Or manually start MongoDB:
mongod
```

### 5. Start the Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

You should see:
```
✓ MongoDB Connected: localhost
✓ Server running on port 5000
✓ API Documentation: http://localhost:5000/api-docs
```

## API Endpoints 🔗

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login user and get JWT token | No |
| GET | `/auth/me` | Get current logged-in user | Yes |

### Posts Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/posts` | Get all published posts | No |
| GET | `/posts/:id` | Get a single post by ID | No |
| POST | `/posts` | Create a new post | Yes |
| PUT | `/posts/:id` | Update a post (author only) | Yes |
| DELETE | `/posts/:id` | Delete a post (author only) | Yes |
| GET | `/posts/category/:categoryId` | Get posts by category | No |

### Comments Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/comments/:postId` | Get comments for a post | No |
| POST | `/comments/:postId` | Add a comment to a post | Yes |
| DELETE | `/comments/:commentId` | Delete a comment | Yes |

### Categories Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/categories` | Get all categories | No |
| POST | `/categories` | Create a new category | Yes |
| DELETE | `/categories/:id` | Delete a category | Yes |

## How to Use the API 🎯

### 1. Register a New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

### 2. Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Create a Category
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Technology",
    "description": "Articles about tech and programming"
  }'
```

### 4. Create a Blog Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Getting Started with Node.js",
    "content": "Node.js is a JavaScript runtime...",
    "category": "CATEGORY_ID",
    "tags": ["nodejs", "javascript", "backend"]
  }'
```

### 5. Add a Comment to a Post
```bash
curl -X POST http://localhost:5000/api/comments/POST_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "content": "Great article! Very helpful."
  }'
```

### 6. Get All Posts
```bash
curl http://localhost:5000/api/posts
```

### 7. Update a Post
```bash
curl -X PUT http://localhost:5000/api/posts/POST_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Updated Title",
    "content": "Updated content..."
  }'
```

### 8. Delete a Post
```bash
curl -X DELETE http://localhost:5000/api/posts/POST_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Interactive API Testing with Swagger 🧪

The easiest way to test the API is using the interactive Swagger UI:

1. **Start the server**: `npm run dev`
2. **Open in browser**: http://localhost:5000/api-docs
3. **Use the Swagger interface to:**
   - Test all endpoints
   - View request/response schemas
   - Authorize requests with your JWT token (click "Authorize" button and paste your token)

## Understanding the Code 📚

### Models Explained

**User Model**: Stores user information with password hashing
- `username`: Unique username
- `email`: Unique email address
- `password`: Hashed with bcryptjs for security
- `bio`: User biography

**Post Model**: Represents a blog post
- `title`: Post title
- `content`: Post content
- `author`: Reference to User who created it
- `category`: Reference to Category
- `tags`: Array of tag strings
- `comments`: Array of Comment references
- `published`: Boolean to control visibility
- `views`: Number of times post was viewed

**Comment Model**: Represents a comment on a post
- `content`: Comment text
- `author`: Reference to User who commented
- `post`: Reference to Post being commented on

**Category Model**: Organizes posts
- `name`: Category name
- `description`: Category description

### Middleware Explained

**Authentication Middleware (`auth.js`)**:
- Verifies JWT token from Authorization header
- Extracts `userId` and makes it available to protected routes
- Returns 401 error if token is missing or invalid

### Controllers Explained

Controllers contain the business logic for handling requests:
- **authController**: Handles registration, login, and user retrieval
- **postController**: Handles CRUD operations for posts
- **commentController**: Handles comment creation and deletion
- **categoryController**: Handles category management

## Important Learning Concepts 🎓

### JWT Authentication Flow
1. User logs in with email/password
2. Server validates credentials
3. Server generates JWT token (expires in 7 days)
4. Client stores token
5. Client includes token in Authorization header for protected routes
6. Server verifies token on each request

### Relationships
- **One User → Many Posts**: A user can write multiple posts
- **One Post → Many Comments**: A post can have multiple comments
- **One User → Many Comments**: A user can comment on multiple posts
- **One Category → Many Posts**: A category can have many posts

### Error Handling
- Validation errors return 400 status
- Unauthorized access returns 401 status
- Forbidden actions return 403 status
- Not found returns 404 status
- Server errors return 500 status

## Database Design 🗄️

The API uses MongoDB with the following collections:

**Users Collection**
- Stores user accounts with hashed passwords
- Unique constraints on username and email

**Posts Collection**
- Stores blog posts
- Contains references (relationships) to Users and Categories
- Embeds an array of Comment IDs

**Comments Collection**
- Stores comments
- References to both Post and User

**Categories Collection**
- Stores category definitions
- Referenced by Posts

## Security Considerations 🔒

- Passwords are hashed using bcryptjs with salt rounds = 10
- JWT tokens expire after 7 days
- Change `JWT_SECRET` in production
- Use HTTPS in production
- Implement rate limiting in production
- Validate all user inputs on both client and server

## Troubleshooting 🔧

### MongoDB Connection Error
- Make sure MongoDB is running on localhost:27017
- Check `.env` file for correct MONGODB_URI

### JWT Token Errors
- Token must be included in Authorization header as: `Bearer YOUR_TOKEN`
- Token expires after 7 days - user needs to login again

### CORS Errors
- CORS is enabled for all origins - in production, restrict to your domain
- Update line in server.js: `app.use(cors({ origin: 'https://yourdomain.com' }))`

### Port Already in Use
- Change PORT in `.env` file or kill process using port 5000

## Next Steps for Enhancement 🚀

1. **Add password reset functionality**
2. **Add user roles (admin, moderator)**
3. **Add pagination for posts and comments**
4. **Add search functionality**
5. **Add post likes/reactions**
6. **Add user follow system**
7. **Add email notifications**
8. **Add unit and integration tests**
9. **Deploy to cloud (Heroku, AWS, or DigitalOcean)**

## License

ISC License - Feel free to use this project for learning purposes!

---

**Happy coding! 🎉 Start learning APIs by building with this project.**
