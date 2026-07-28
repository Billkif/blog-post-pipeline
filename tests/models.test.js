const User = require('../src/models/User');
const Post = require('../src/models/Post');

// Mongoose runs schema validators in-memory, so these assertions need no DB
// connection. They lock in the business rules declared on the schemas.

describe('User model validation', () => {
  it('rejects an invalid email format', () => {
    const user = new User({
      username: 'bob',
      email: 'not-an-email',
      password: 'secret1',
    });

    const err = user.validateSync();

    expect(err).toBeDefined();
    expect(err.errors.email).toBeDefined();
  });

  it('requires username, email and password', () => {
    const user = new User({});

    const err = user.validateSync();

    expect(err.errors.username).toBeDefined();
    expect(err.errors.email).toBeDefined();
    expect(err.errors.password).toBeDefined();
  });
});

describe('Post model validation', () => {
  it('requires a title, content and author', () => {
    const post = new Post({});

    const err = post.validateSync();

    expect(err.errors.title).toBeDefined();
    expect(err.errors.content).toBeDefined();
    expect(err.errors.author).toBeDefined();
  });
});
