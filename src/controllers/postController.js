const Post = require('../models/Post');
const Comment = require('../models/Comment');

// @route   GET /api/posts
// @desc    Get all posts
// @access  Public
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find({ published: true })
      .populate('author', 'username email')
      .populate('category', 'name')
      .populate({
        path: 'comments',
        populate: { path: 'author', select: 'username email' },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: posts.length,
      posts,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   GET /api/posts/:id
// @desc    Get single post by ID
// @access  Public
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username email bio')
      .populate('category', 'name')
      .populate({
        path: 'comments',
        populate: { path: 'author', select: 'username email' },
      });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Increment view count
    post.views += 1;
    await post.save();

    res.status(200).json({ post });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   POST /api/posts
// @desc    Create a new post
// @access  Private
exports.createPost = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const post = new Post({
      title,
      content,
      author: req.userId,
      category: category || null,
      tags: tags || [],
    });

    await post.save();
    await post.populate('author', 'username email');

    res.status(201).json({
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   PUT /api/posts/:id
// @desc    Update a post
// @access  Private
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this post' });
    }

    const { title, content, category, tags, published } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (category) post.category = category;
    if (tags) post.tags = tags;
    if (published !== undefined) post.published = published;

    await post.save();
    await post.populate('author', 'username email');

    res.status(200).json({
      message: 'Post updated successfully',
      post,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   DELETE /api/posts/:id
// @desc    Delete a post
// @access  Private
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await Post.deleteOne({ _id: req.params.id });
    await Comment.deleteMany({ post: req.params.id }); // Delete all comments on the post

    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   GET /api/posts/category/:categoryId
// @desc    Get posts by category
// @access  Public
exports.getPostsByCategory = async (req, res) => {
  try {
    const posts = await Post.find({ category: req.params.categoryId, published: true })
      .populate('author', 'username email')
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: posts.length,
      posts,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
