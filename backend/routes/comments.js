const router = require('express').Router();
const Comment = require('../models/Comment');
const auth = require('../middleware/auth');

router.get('/:postId', async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate('author', 'username').sort({ createdAt: -1 });
  res.json(comments);
});

router.post('/:postId', auth, async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,
    author: req.user.id,
    post: req.params.postId
  });
  res.json(comment);
});

router.delete('/:id', auth, async (req, res) => {
  await Comment.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Comment deleted' });
});

module.exports = router;
