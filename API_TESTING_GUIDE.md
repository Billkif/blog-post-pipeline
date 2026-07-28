# API Testing Guide 🧪

This guide provides detailed examples for testing all API endpoints. You can use either Postman, curl, or the built-in Swagger UI at `http://localhost:5000/api-docs`.

---

## 1. Authentication APIs 🔐

### Register a New User

**Endpoint**: `POST /api/auth/register`

**Request Body**:
```json
{
  "username": "alice_wonder",
  "email": "alice@example.com",
  "password": "securePassword123",
  "confirmPassword": "securePassword123"
}
```

**cURL Command**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice_wonder",
    "email": "alice@example.com",
    "password": "securePassword123",
    "confirmPassword": "securePassword123"
  }'
```

**Success Response (201)**:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NTMwYTI5MDExMmI0YzAwMDAwMDAwMDEiLCJpYXQiOjE2OTc4NDcwNjQsImV4cCI6MTY5ODQ1MTg2NH0.abc123...",
  "user": {
    "id": "6530a29011b24c00000000001",
    "username": "alice_wonder",
    "email": "alice@example.com"
  }
}
```

**Save the token!** You'll need it for protected endpoints.

---

### Login User

**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "email": "alice@example.com",
  "password": "securePassword123"
}
```

**cURL Command**:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "securePassword123"
  }'
```

**Success Response (200)**:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6530a29011b24c00000000001",
    "username": "alice_wonder",
    "email": "alice@example.com"
  }
}
```

---

### Get Current User

**Endpoint**: `GET /api/auth/me`

**Headers**:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**cURL Command**:
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200)**:
```json
{
  "user": {
    "_id": "6530a29011b24c00000000001",
    "username": "alice_wonder",
    "email": "alice@example.com",
    "bio": "",
    "createdAt": "2024-10-20T10:11:04.000Z",
    "updatedAt": "2024-10-20T10:11:04.000Z"
  }
}
```

---

## 2. Categories APIs 📂

### Create a Category

**Endpoint**: `POST /api/categories`

**Headers**: `Authorization: Bearer YOUR_TOKEN`

**Request Body**:
```json
{
  "name": "Web Development",
  "description": "Articles about building web applications"
}
```

**cURL Command**:
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Web Development",
    "description": "Articles about building web applications"
  }'
```

**Success Response (201)**:
```json
{
  "message": "Category created successfully",
  "category": {
    "_id": "6530a29011b24c00000000002",
    "name": "Web Development",
    "description": "Articles about building web applications",
    "createdAt": "2024-10-20T10:15:00.000Z",
    "updatedAt": "2024-10-20T10:15:00.000Z"
  }
}
```

**Save the category ID** - you'll use it when creating posts!

---

### Create More Categories

```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "Mobile Development", "description": "iOS and Android"}'

curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "Database Design", "description": "SQL and NoSQL databases"}'

curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "DevOps", "description": "Deployment and infrastructure"}'
```

---

### Get All Categories

**Endpoint**: `GET /api/categories`

**cURL Command**:
```bash
curl http://localhost:5000/api/categories
```

**Success Response (200)**:
```json
{
  "count": 4,
  "categories": [
    {
      "_id": "6530a29011b24c00000000002",
      "name": "Web Development",
      "description": "Articles about building web applications",
      "createdAt": "2024-10-20T10:15:00.000Z",
      "updatedAt": "2024-10-20T10:15:00.000Z"
    },
    {
      "_id": "6530a29011b24c00000000003",
      "name": "Mobile Development",
      "description": "iOS and Android",
      "createdAt": "2024-10-20T10:16:00.000Z",
      "updatedAt": "2024-10-20T10:16:00.000Z"
    }
  ]
}
```

---

## 3. Posts APIs 📝

### Create a Blog Post

**Endpoint**: `POST /api/posts`

**Headers**: `Authorization: Bearer YOUR_TOKEN`

**Request Body**:
```json
{
  "title": "Getting Started with Express.js",
  "content": "Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. In this post, we'll explore the basics of Express and how to build your first API.",
  "category": "6530a29011b24c00000000002",
  "tags": ["nodejs", "express", "backend", "javascript"]
}
```

**cURL Command**:
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Getting Started with Express.js",
    "content": "Express.js is a minimal and flexible Node.js web application framework...",
    "category": "6530a29011b24c00000000002",
    "tags": ["nodejs", "express", "backend"]
  }'
```

**Success Response (201)**:
```json
{
  "message": "Post created successfully",
  "post": {
    "_id": "6530a29011b24c00000000010",
    "title": "Getting Started with Express.js",
    "content": "Express.js is a minimal and flexible...",
    "author": {
      "_id": "6530a29011b24c00000000001",
      "username": "alice_wonder",
      "email": "alice@example.com"
    },
    "category": "6530a29011b24c00000000002",
    "tags": ["nodejs", "express", "backend"],
    "comments": [],
    "published": true,
    "views": 0,
    "createdAt": "2024-10-20T10:20:00.000Z",
    "updatedAt": "2024-10-20T10:20:00.000Z"
  }
}
```

**Save the post ID** - you'll need it for adding comments!

---

### Create More Posts

```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "MongoDB Best Practices",
    "content": "When working with MongoDB, following best practices ensures optimal performance and data integrity. In this article, we discuss indexing strategies, query optimization, and data modeling.",
    "category": "6530a29011b24c00000000004",
    "tags": ["mongodb", "database", "nosql"]
  }'

curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "React Hooks Explained",
    "content": "React Hooks allow you to use state and lifecycle features in functional components. Learn about useState, useEffect, useContext, and custom hooks.",
    "category": "6530a29011b24c00000000003",
    "tags": ["react", "javascript", "hooks"]
  }'
```

---

### Get All Published Posts

**Endpoint**: `GET /api/posts`

**cURL Command**:
```bash
curl http://localhost:5000/api/posts
```

**Success Response (200)**:
```json
{
  "count": 3,
  "posts": [
    {
      "_id": "6530a29011b24c00000000010",
      "title": "Getting Started with Express.js",
      "content": "Express.js is a minimal and flexible...",
      "author": {
        "_id": "6530a29011b24c00000000001",
        "username": "alice_wonder",
        "email": "alice@example.com"
      },
      "category": {
        "_id": "6530a29011b24c00000000002",
        "name": "Web Development"
      },
      "tags": ["nodejs", "express", "backend"],
      "comments": [],
      "published": true,
      "views": 0,
      "createdAt": "2024-10-20T10:20:00.000Z",
      "updatedAt": "2024-10-20T10:20:00.000Z"
    }
  ]
}
```

---

### Get Single Post by ID

**Endpoint**: `GET /api/posts/:id`

**cURL Command**:
```bash
curl http://localhost:5000/api/posts/6530a29011b24c00000000010
```

**Note**: This endpoint increments the view count!

**Success Response (200)**:
```json
{
  "post": {
    "_id": "6530a29011b24c00000000010",
    "title": "Getting Started with Express.js",
    "content": "Express.js is a minimal and flexible...",
    "author": {
      "_id": "6530a29011b24c00000000001",
      "username": "alice_wonder",
      "email": "alice@example.com",
      "bio": ""
    },
    "category": {
      "_id": "6530a29011b24c00000000002",
      "name": "Web Development"
    },
    "tags": ["nodejs", "express", "backend"],
    "comments": [],
    "published": true,
    "views": 1,
    "createdAt": "2024-10-20T10:20:00.000Z",
    "updatedAt": "2024-10-20T10:20:00.000Z"
  }
}
```

---

### Update a Post

**Endpoint**: `PUT /api/posts/:id`

**Headers**: `Authorization: Bearer YOUR_TOKEN`

**Request Body** (only include fields you want to update):
```json
{
  "title": "Getting Started with Express.js - Updated",
  "content": "Updated content here...",
  "published": true
}
```

**cURL Command**:
```bash
curl -X PUT http://localhost:5000/api/posts/6530a29011b24c00000000010 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Getting Started with Express.js - Updated"
  }'
```

**Success Response (200)**:
```json
{
  "message": "Post updated successfully",
  "post": { }
}
```

---

### Delete a Post

**Endpoint**: `DELETE /api/posts/:id`

**Headers**: `Authorization: Bearer YOUR_TOKEN`

**cURL Command**:
```bash
curl -X DELETE http://localhost:5000/api/posts/6530a29011b24c00000000010 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Success Response (200)**:
```json
{
  "message": "Post deleted successfully"
}
```

---

### Get Posts by Category

**Endpoint**: `GET /api/posts/category/:categoryId`

**cURL Command**:
```bash
curl http://localhost:5000/api/posts/category/6530a29011b24c00000000002
```

---

## 4. Comments APIs 💬

### Add a Comment to a Post

**Endpoint**: `POST /api/comments/:postId`

**Headers**: `Authorization: Bearer YOUR_TOKEN`

**Request Body**:
```json
{
  "content": "Great article! This really helped me understand Express better."
}
```

**cURL Command**:
```bash
curl -X POST http://localhost:5000/api/comments/6530a29011b24c00000000010 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "content": "Great article! This really helped me understand Express better."
  }'
```

**Success Response (201)**:
```json
{
  "message": "Comment created successfully",
  "comment": {
    "_id": "6530a29011b24c00000000020",
    "content": "Great article! This really helped me understand Express better.",
    "author": {
      "_id": "6530a29011b24c00000000001",
      "username": "alice_wonder",
      "email": "alice@example.com"
    },
    "post": "6530a29011b24c00000000010",
    "createdAt": "2024-10-20T11:00:00.000Z",
    "updatedAt": "2024-10-20T11:00:00.000Z"
  }
}
```

---

### Get All Comments for a Post

**Endpoint**: `GET /api/comments/:postId`

**cURL Command**:
```bash
curl http://localhost:5000/api/comments/6530a29011b24c00000000010
```

**Success Response (200)**:
```json
{
  "count": 1,
  "comments": [
    {
      "_id": "6530a29011b24c00000000020",
      "content": "Great article!...",
      "author": {
        "_id": "6530a29011b24c00000000001",
        "username": "alice_wonder",
        "email": "alice@example.com"
      },
      "post": "6530a29011b24c00000000010",
      "createdAt": "2024-10-20T11:00:00.000Z",
      "updatedAt": "2024-10-20T11:00:00.000Z"
    }
  ]
}
```

---

### Delete a Comment

**Endpoint**: `DELETE /api/comments/:commentId`

**Headers**: `Authorization: Bearer YOUR_TOKEN`

**cURL Command**:
```bash
curl -X DELETE http://localhost:5000/api/comments/6530a29011b24c00000000020 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Success Response (200)**:
```json
{
  "message": "Comment deleted successfully"
}
```

---

## HTTP Status Codes Reference 📊

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Request succeeded | GET posts returned successfully |
| 201 | Created - Resource created | New post created |
| 400 | Bad Request - Invalid input | Missing required fields |
| 401 | Unauthorized - No/invalid token | Token missing or expired |
| 403 | Forbidden - Not authorized for action | Trying to delete someone else's post |
| 404 | Not Found - Resource doesn't exist | Post ID doesn't exist |
| 500 | Server Error - Something went wrong | Database connection failed |

---

## Quick Testing Workflow 🚀

1. **Register a user**
   ```bash
   POST /api/auth/register
   ```

2. **Copy the returned token**

3. **Create categories**
   ```bash
   POST /api/categories
   ```

4. **Create a post** (use category ID from step 3)
   ```bash
   POST /api/posts
   ```

5. **Get all posts**
   ```bash
   GET /api/posts
   ```

6. **View a single post** (this increments views)
   ```bash
   GET /api/posts/{postId}
   ```

7. **Add a comment** (use post ID from step 4)
   ```bash
   POST /api/comments/{postId}
   ```

8. **Get comments**
   ```bash
   GET /api/comments/{postId}
   ```

---

## Tips for Testing 💡

- **Always include Content-Type header** for POST/PUT requests:
  ```
  -H "Content-Type: application/json"
  ```

- **Always include Authorization header** for protected endpoints:
  ```
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
  ```

- **Use Swagger UI** at `http://localhost:5000/api-docs` for interactive testing - no manual copying of tokens needed!

- **Test error cases** - try invalid emails, missing fields, wrong passwords, etc.

---

**Happy testing! 🎉**
