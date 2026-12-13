const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const Message = require('../models/Message');
const protect = require('../middleware/auth');
const sendMail = require('../utils/sendMail');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many messages, try again later.' },
});

// POST /api/contact  (public)
router.post('/', limiter, async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  await Message.create({ name, email, message });

  // email is optional; a mail problem never loses the message (it is already saved)
  try {
    await sendMail({ name, email, message });
  } catch (err) {
    console.error('Email failed:', err.message);
  }

  res.status(201).json({ message: 'Thanks! Your message has been sent.' });
});

// GET /api/contact  (admin)
router.get('/', protect, async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }));
});

// DELETE /api/contact/:id  (admin)
router.delete('/:id', protect, async (req, res) => {
  await Message.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
