const Post = require("../models/post.model");

// Create Post
exports.createPost = async (req, res) => {
  try {

    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      user: req.user._id
    });

    res.status(201).json(post);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get Posts with Pagination
exports.getPosts = async (req, res) => {

  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const posts = await Post.find({ user: req.user._id })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Post.countDocuments({ user: req.user._id });

    res.json({
      posts,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};


// Fetch Post by ID (for Edit Page)
exports.getPostById = async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};


// Update Post
exports.updatePost = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Ownership check
    if (post.user.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    post.title = req.body.title;
    post.content = req.body.content;

    const updatedPost = await post.save();

    res.json(updatedPost);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Delete Post
exports.deletePost = async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Ownership check
    if (post.user.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};