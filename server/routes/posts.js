const router = require('express').Router();
const Post = require('../models/Post');
const protect = require('../middleware/auth');

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'post';

async function uniqueSlug(title) {
  const base = slugify(title);
  let slug = base;
  let n = 1;
  while (await Post.exists({ slug })) slug = `${base}-${++n}`;
  return slug;
}

const toTags = (t) =>
  (Array.isArray(t) ? t : String(t || '').split(','))
    .map((x) => String(x).trim())
    .filter(Boolean)
    .slice(0, 10);

const pick = (b) =>
  Object.fromEntries(
    Object.entries({
      title: b.title,
      excerpt: b.excerpt,
      content: b.content,
      cover: b.cover,
      tags: b.tags === undefined ? undefined : toTags(b.tags),
      published: b.published,
    }).filter(([, v]) => v !== undefined)
  );

// GET /api/posts?tag=react&limit=3  (public, published only, no content body)
router.get('/', async (req, res) => {
  const filter = { published: true };
  if (req.query.tag) filter.tags = String(req.query.tag);
  let query = Post.find(filter).select('-content').sort({ createdAt: -1 });
  const limit = parseInt(req.query.limit, 10);
  if (limit > 0) query = query.limit(Math.min(limit, 50));
  res.json(await query);
});

// GET /api/posts/admin/all  (admin, includes drafts) - must stay above /:slug
router.get('/admin/all', protect, async (req, res) => {
  res.json(await Post.find().select('-content').sort({ createdAt: -1 }));
});

// GET /api/posts/admin/:id  (admin, full post for editing)
router.get('/admin/:id', protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// GET /api/posts/:slug  (public)
router.get('/:slug', async (req, res) => {
  const post = await Post.findOne({ slug: String(req.params.slug), published: true });
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// POST /api/posts  (admin)
router.post('/', protect, async (req, res) => {
  const data = pick(req.body);
  if (!data.title) return res.status(400).json({ message: 'Title is required' });
  const post = await Post.create({ ...data, slug: await uniqueSlug(data.title) });
  res.status(201).json(post);
});

// PUT /api/posts/:id  (admin) - slug stays the same so links keep working
router.put('/:id', protect, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// DELETE /api/posts/:id  (admin)
router.delete('/:id', protect, async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json({ message: 'Deleted' });
});

module.exports = router;
