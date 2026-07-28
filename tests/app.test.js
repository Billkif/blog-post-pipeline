const request = require('supertest');
const app = require('../src/app');

// These tests hit real Express routing, middleware, and controller validation.
// Every assertion covers a code path that returns *before* any database call,
// so the suite runs deterministically in CI without a MongoDB instance.

describe('Welcome route', () => {
  it('GET / returns the API welcome payload with the expected shape', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      message: 'Welcome to Personal Blog API',
      documentation: expect.any(String),
      version: '1.0.0',
    });
  });
});

describe('404 handler', () => {
  it('returns 404 with a JSON message for an unknown route', async () => {
    const res = await request(app).get('/this-route-does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Route not found' });
  });
});

describe('Auth middleware (protected routes)', () => {
  it('rejects a request with no Authorization header (401)', async () => {
    const res = await request(app).get('/api/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/no token provided/i);
  });

  it('rejects a POST /api/posts with no token before touching the DB (401)', async () => {
    const res = await request(app)
      .post('/api/posts')
      .send({ title: 'Hello', content: 'World' });

    expect(res.status).toBe(401);
  });
});

describe('Registration validation', () => {
  it('returns 400 when required fields are missing', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'alice' });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/all required fields/i);
  });

  it('returns 400 when password and confirmPassword do not match', async () => {
    const res = await request(app).post('/api/auth/register').send({
      username: 'alice',
      email: 'alice@example.com',
      password: 'secret1',
      confirmPassword: 'secret2',
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/passwords do not match/i);
  });
});
