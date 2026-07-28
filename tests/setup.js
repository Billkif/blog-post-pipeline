// Runs before the test framework is installed in each test file.
// These tests exercise HTTP/validation behavior that happens *before* any
// database call, so no MongoDB connection is needed. We only need the env
// vars that the code reads at import/handler time.
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-key';
process.env.NODE_ENV = 'test';
