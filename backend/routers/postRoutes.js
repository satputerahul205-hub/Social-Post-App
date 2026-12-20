const express = require('express');
const router = express.Router();

const Post = require('../models/Post');
const authMiddleware = require('../middleware/authMiddleware');

// Create Post API
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { content, image } = req.body;

    if (!content && !image) {
      return res.status(400).json({
        message: 'Please add text or image'
      });
    }

    const newPost = new Post({
      user: req.user,
      content,
      image
    });

    await newPost.save();

    res.status(201).json({
      message: 'Post created successfully',
      post: newPost
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Posts API
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'username')
      .populate('comments.user', 'username')
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Like Post API
router.post('/like/:postId', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        message: 'Post not found'
      });
    }

    const userId = req.user;

    if (post.likes.includes(userId)) {
      return res.status(400).json({
        message: 'You already liked this post'
      });
    }

    post.likes.push(userId);

    await post.save();

    res.json({
      message: 'Post liked successfully',
      likes: post.likes.length
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Add Comment API
router.post('/comment/:postId', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        message: 'Comment cannot be empty'
      });
    }

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        message: 'Post not found'
      });
    }

    post.comments.push({
      user: req.user,
      text: text
    });

    await post.save();

    res.json({
      message: 'Comment added successfully',
      comments: post.comments.length
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;