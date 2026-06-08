const router = require('express').Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  const posts = await Post.find().populate('author', 'username').sort({ createdAt: -1 });
  res.json(posts);
});

router.post('/', auth, async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user.id });
  res.json(post);
});

router.delete('/:id', auth, async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Post deleted' });
});

router.put('/:id/like', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (post.likes.includes(req.user.id)) {
    post.likes = post.likes.filter(id => id.toString() !== req.user.id);
  } else {
    post.likes.push(req.user.id);
  }
  await post.save();
  res.json(post);
});

module.exports = router;
