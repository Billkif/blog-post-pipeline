# 🚀 Quick Start Guide

Get your Personal Blog API running in minutes!

## Prerequisites ✅

- Node.js installed (v14 or higher)
- MongoDB running locally on port 27017
- npm (comes with Node.js)

## 1. Start MongoDB

### On Windows:
```bash
# If MongoDB is installed as a service, it should start automatically
# Or manually start it:
mongod
```

### Verify MongoDB is Running:
```bash
# Open another terminal and run:
mongosh
# You should see: test>
# Type: exit
```

## 2. Install Dependencies

```bash
cd "d:\My personal dev journey\blog-posts-app"
npm install
```

✓ Dependencies installed successfully!

## 3. Start the API Server

```bash
npm run dev
```

You should see:
```
✓ MongoDB Connected: localhost
✓ Server running on port 5000
✓ API Documentation: http://localhost:5000/api-docs
```

## 4. Open API Documentation

In your browser, go to:
```
http://localhost:5000/api-docs
```

You'll see the **Swagger UI** with all endpoints!

## 5. Test Your API

### Option A: Use Swagger UI (Easiest! 🎉)

1. Go to http://localhost:5000/api-docs
2. Click on "POST /api/auth/register"
3. Click "Try it out"
4. Fill in the form:
   ```json
   {
     "username": "testuser",
     "email": "test@example.com",
     "password": "password123",
     "confirmPassword": "password123"
   }
   ```
5. Click "Execute"
6. **Copy the token from the response!**

### Option B: Use cURL

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

## 6. Continue Testing with Swagger

1. Get your token from registration
2. Click the **"Authorize"** button at the top of Swagger UI
3. Paste: `Bearer YOUR_TOKEN_HERE` (replace YOUR_TOKEN_HERE)
4. Click "Authorize"
5. Now test protected endpoints:
   - Create a category
   - Create a post
   - Add a comment

## Project Files Structure 📁

```
blog-posts-app/
├── src/
│   ├── server.js                 # ← Main file (starts here)
│   ├── config/
│   │   ├── database.js           # Connects to MongoDB
│   │   └── swagger.js            # API documentation config
│   ├── models/                   # Database schemas
│   ├── controllers/              # Business logic
│   ├── routes/                   # API endpoints
│   └── middleware/               # Auth middleware
├── .env                          # Configuration
├── package.json                  # Dependencies
├── README.md                     # Full documentation
├── API_TESTING_GUIDE.md          # Detailed endpoint examples
└── LEARNING_GUIDE.md             # Educational material
```

## Available Commands

```bash
# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# (Optional) Run tests
npm test
```

## Common Issues & Solutions 🔧

### Issue: "MongoDB connection failed"
**Solution**: Make sure MongoDB is running
```bash
mongod
```

### Issue: "Port 5000 already in use"
**Solution**: Change PORT in .env file
```
PORT=5001
```

### Issue: "Cannot find module"
**Solution**: Reinstall dependencies
```bash
rm -r node_modules package-lock.json
npm install
```

### Issue: "JWT token invalid"
**Solution**: Tokens expire after 7 days. Register/login again.

## Next Steps 📚

1. **Read [LEARNING_GUIDE.md](./LEARNING_GUIDE.md)** - Learn API concepts
2. **Follow [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)** - Test all endpoints
3. **Read [README.md](./README.md)** - Complete documentation

## API Endpoints Summary

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| POST | `/auth/register` | Create account | No |
| POST | `/auth/login` | Get JWT token | No |
| GET | `/posts` | See all posts | No |
| POST | `/posts` | Create post | Yes |
| POST | `/categories` | Create category | Yes |
| POST | `/comments/:postId` | Add comment | Yes |

## Learn While Building! 🎓

This project teaches:
- ✅ RESTful API design
- ✅ MongoDB & Mongoose
- ✅ Authentication with JWT
- ✅ Express.js routing
- ✅ Data relationships
- ✅ Error handling
- ✅ API documentation

---

**That's it! You're ready to build APIs! 🎉**

Questions? Check out:
- [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md) for examples
- [LEARNING_GUIDE.md](./LEARNING_GUIDE.md) for concepts
- [README.md](./README.md) for detailed documentation
