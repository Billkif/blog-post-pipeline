require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');

// Connect to MongoDB
connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✓ Server running on port ${PORT}`);
  console.log(`✓ API Documentation: http://localhost:${PORT}/api-docs\n`);
});
