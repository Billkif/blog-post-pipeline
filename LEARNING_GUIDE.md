# Learning Guide: Building APIs from Scratch 🎓

This document walks you through key concepts and learning points as you build this Blog API project.

---

## 1. What is an API? 🤔

**API** = Application Programming Interface

Think of it as a "menu" at a restaurant:
- The restaurant (your server) provides a menu (API)
- Customers (client applications) read the menu to see what they can order
- Customers place orders (make requests)
- Restaurant prepares food and serves it (sends responses)

**In our Blog API:**
- We provide endpoints (like menu items)
- Clients can register, create posts, add comments, etc.

---

## 2. REST API Principles 📐

REST = Representational State Transfer

**REST follows these principles:**

| Principle | Meaning | Example |
|-----------|---------|---------|
| **Client-Server** | Client and server are separate | Browser talks to server |
| **Stateless** | Each request is independent | No session memory needed |
| **Resource-Based** | API works with resources | Posts, Users, Comments are resources |
| **Standard Methods** | Use HTTP verbs properly | GET, POST, PUT, DELETE |

**HTTP Methods:**
- **GET** - Retrieve data (no side effects)
- **POST** - Create new data
- **PUT** - Update existing data
- **DELETE** - Remove data

**Our API follows REST:**
```
GET    /api/posts           → Get all posts
GET    /api/posts/:id       → Get one post
POST   /api/posts           → Create a post
PUT    /api/posts/:id       → Update a post
DELETE /api/posts/:id       → Delete a post
```

---

## 3. Project Architecture 🏗️

```
┌─────────────────────────────────────────┐
│         CLIENT (Browser/App)            │
│      Makes HTTP Requests                │
└────────────────┬────────────────────────┘
                 │
                 ↓ HTTP Request
         ┌──────────────────┐
         │   EXPRESS SERVER │
         │   (routes/)      │
         └────────┬─────────┘
                  │
                  ↓ Calls
         ┌──────────────────┐
         │  CONTROLLERS     │
         │  (business logic)│
         └────────┬─────────┘
                  │
                  ↓ Uses
         ┌──────────────────┐
         │  MODELS          │
         │  (database access)
         └────────┬─────────┘
                  │
                  ↓ Queries
         ┌──────────────────┐
         │    MONGODB       │
         │   (persistence)  │
         └──────────────────┘
```

**Each layer has a responsibility:**
1. **Routes**: Define what endpoints exist
2. **Controllers**: Handle the business logic (what to do)
3. **Models**: Define data structure and database operations
4. **Database**: Store the data persistently

---

## 4. Authentication with JWT 🔐

### Why do we need authentication?

We need to know:
- Who is making the request?
- Are they allowed to do this action?

### JWT (JSON Web Token) Flow

**Step 1: User Registers/Logs In**
```
User sends: email, password
Server checks: Is password correct?
Server creates: JWT token (like a ticket)
Server sends: Token to user
```

**Step 2: User Makes Protected Request**
```
User includes: Authorization header with token
Server checks: Is token valid?
Server extracts: User ID from token
Server allows: Request to proceed
```

**JWT Structure:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 . eyJ1c2VySWQiOiI2NTMwYTI5MCIsImlhdCI6MTY5Nzg0NzA2NH0 . abc123...
          header                           payload                              signature
```

**What's encoded:**
- **Header**: Algorithm used (HS256)
- **Payload**: User ID, issued time, expiration time
- **Signature**: Proves token wasn't tampered with

**Why JWT is secure:**
1. Token expires after 7 days (user must login again)
2. Signature proves only server created it
3. Server checks signature on every protected request

---

## 5. Data Models & Relationships 📊

### Entity Relationship Diagram

```
┌────────────┐          ┌─────────┐
│    User    │    1──n  │  Posts  │
└────────────┘          └─────────┘
      │ 1
      │
      n─ ┌──────────────┐
         │  Comments    │
         └──────────────┘
              n
              │
              └─ 1 ┌──────────────┐
                   │  Posts       │
                   └──────────────┘
```

**Relationships:**
- **One User → Many Posts**: A user can write multiple posts
- **One Post → Many Comments**: A post can have many comments  
- **One User → Many Comments**: A user can comment multiple times
- **One Post → One Category**: A post belongs to a category
- **One Category → Many Posts**: A category has many posts

### Why Relationships Matter

Instead of duplicating data:
```javascript
// ❌ BAD - Duplicating user data in every post
{
  title: "My Blog",
  author: {
    id: "123",
    name: "Alice",
    email: "alice@example.com",
    bio: "..."
  }
}

// ✅ GOOD - Store reference, populate when needed
{
  title: "My Blog",
  author: "123"  // Just the ID
}
// Populate author when needed:
Post.findById(id).populate("author")
```

---

## 6. Error Handling & HTTP Status Codes 🚨

### Why Status Codes Matter

HTTP status codes tell the client what happened:

**2xx - Success**
```
200 OK - Request succeeded
201 Created - New resource created
```

**4xx - Client Error**
```
400 Bad Request - Malformed request (wrong data format)
401 Unauthorized - Need to login
403 Forbidden - You don't have permission
404 Not Found - Resource doesn't exist
```

**5xx - Server Error**
```
500 Internal Server Error - Something went wrong on server
```

### Our API Uses Proper Status Codes

```javascript
// ✅ Registration successful
res.status(201).json({ message: "User registered" })

// ❌ Missing email field
res.status(400).json({ message: "Email required" })

// ❌ Wrong password
res.status(401).json({ message: "Invalid credentials" })

// ❌ Not your post to delete
res.status(403).json({ message: "Not authorized" })

// ❌ Post doesn't exist
res.status(404).json({ message: "Post not found" })
```

---

## 7. Security Concepts 🔒

### Password Hashing

**Why not store plain passwords?**
```javascript
// ❌ If database is hacked, passwords are exposed
database = {
  user: "alice@example.com",
  password: "password123"  // DANGER!
}

// ✅ Hash passwords with salt
database = {
  user: "alice@example.com",
  password: "$2b$10$..."  // Hashed and salted
}
```

**bcryptjs does this:**
- Takes password + random salt
- Runs through hash function 10 times
- Stores only the hash
- When user logs in, hashes entered password and compares hashes

### Input Validation

**Why validate?**
```javascript
// ❌ No validation - attackers can break things
const user = new User({
  username: "<script>alert('hack')</script>",
  email: "not-an-email"
})

// ✅ Validate input
const user = new User({
  username: "alice",  // Letters/numbers only
  email: "alice@example.com"  // Must be valid email
})
```

---

## 8. Middleware Concept 🔀

**Middleware** = Code that runs before route handlers

Think of it as airport security:
```
Traveler (Request)
    ↓
[Security Check] ← Middleware
    ↓
Gate Agent ← Route Handler
    ↓
Airplane ← Response
```

**Our auth middleware:**
```javascript
app.get("/protected", authMiddleware, routeHandler)
//                     ^^^^^^^^^^^^^^
//              Runs this first!

// authMiddleware:
// 1. Check if token exists
// 2. Verify token is valid
// 3. Extract user ID
// 4. Call next() to proceed OR send error
```

---

## 9. Testing Your API 🧪

### Types of Tests

**Unit Tests** - Test individual functions
```javascript
// Test: Does bcrypt correctly hash passwords?
const password = "test123"
const hash = await bcrypt.hash(password, 10)
expect(bcrypt.compare(password, hash)).toBe(true)
```

**Integration Tests** - Test multiple parts together
```javascript
// Test: Can user register and then login?
1. POST /api/auth/register
2. POST /api/auth/login with same credentials
3. Verify token works
```

**Manual Testing** - Use Postman or curl
```bash
# Test creating a post
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title": "Test"}'
```

### Testing Tools

- **Swagger UI** - Interactive testing (http://localhost:5000/api-docs)
- **Postman** - Desktop app for API testing
- **curl** - Command-line tool
- **Jest/Mocha** - Automated testing frameworks

---

## 10. Deployment Considerations 🚀

### Before deploying to production:

1. **Environment Variables**
   ```
   ❌ Don't: Hardcode secrets in code
   ✅ Do: Use .env files (keep .env in .gitignore)
   ```

2. **Database**
   ```
   ❌ Don't: Use localhost MongoDB
   ✅ Do: Use MongoDB Atlas (cloud) or managed database
   ```

3. **CORS**
   ```javascript
   ❌ Don't: Allow all origins
   app.use(cors())
   
   ✅ Do: Whitelist specific origins
   app.use(cors({ origin: 'https://yourdomain.com' }))
   ```

4. **HTTPS**
   ```
   ❌ Don't: Use HTTP in production
   ✅ Do: Use HTTPS (SSL certificates)
   ```

5. **Rate Limiting**
   ```
   ❌ Don't: Allow unlimited requests
   ✅ Do: Limit requests per IP/user
   ```

6. **Input Validation**
   ```
   ❌ Don't: Trust user input
   ✅ Do: Always validate and sanitize
   ```

---

## 11. Common API Patterns 🎯

### CRUD Operations

**C**reate, **R**ead, **U**pdate, **D**elete

```javascript
// CREATE - POST
app.post("/posts", createPost)

// READ - GET
app.get("/posts", getAllPosts)
app.get("/posts/:id", getPostById)

// UPDATE - PUT
app.put("/posts/:id", updatePost)

// DELETE - DELETE
app.delete("/posts/:id", deletePost)
```

### Pagination (For scaling)

Instead of returning all 10,000 posts:
```javascript
// Limit to 10 per page
GET /api/posts?page=1&limit=10
GET /api/posts?page=2&limit=10
```

### Filtering & Search

```javascript
// Get posts by category
GET /api/posts?category=technology

// Search for posts
GET /api/posts?search=nodejs

// Sort by date
GET /api/posts?sort=createdAt
```

---

## 12. Next Steps to Improve 📈

1. **Add validation library** - Use Joi or Zod for robust validation
2. **Add rate limiting** - Prevent brute force attacks
3. **Add logging** - Track what's happening (Winston, Morgan)
4. **Add caching** - Speed up repeated requests (Redis)
5. **Add tests** - Automated testing with Jest
6. **Add CI/CD** - Automatic testing on code push (GitHub Actions)
7. **Add monitoring** - Track errors in production (Sentry)

---

## Key Takeaways 💡

1. **APIs are just conventions** - HTTP methods, status codes, JSON format
2. **Separation of concerns** - Routes, Controllers, Models, Database
3. **Security first** - Hash passwords, validate input, use JWT
4. **Relationships** - Use references instead of duplicating data
5. **Error handling** - Use proper HTTP status codes
6. **Testing** - Always test your API before deployment
7. **Learn by doing** - This project teaches by building real features

---

## Resources to Learn More 📚

- **Express.js Docs**: https://expressjs.com
- **MongoDB Docs**: https://docs.mongodb.com
- **JWT Explanation**: https://jwt.io/introduction
- **REST API Best Practices**: https://restfulapi.net
- **Node.js Learning Path**: https://nodejs.org/en/learn

---

**You've built a real API! Congrats! 🎉**

This is a solid foundation. Keep building on it, learn more about testing, deployment, and scaling. Good luck!
