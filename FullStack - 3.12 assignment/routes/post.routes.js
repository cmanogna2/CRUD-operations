const express = require("express");
const router = express.Router();

const { createPost, getPosts } = require("../controllers/post.controller");
const auth = require("../middleware/auth");

router.post("/posts", auth, createPost);
router.get("/posts", auth, getPosts);

module.exports = router;