const router = require('express').Router();
const Timeline = require('../models/Timeline');
const protect = require('../middleware/auth');

// only allow known fields from the request body
const pick = (b) =>
  Object.fromEntries(
    Object.entries({
      type: b.type,
      title: b.title,
      organization: b.organization,
      location: b.location,
      startDate: b.startDate,
      endDate: b.endDate,
      description: b.description,
    }).filter(([, v]) => v !== undefined)
  );

// GET /api/timeline?type=experience|education  (public)
router.get('/', async (req, res) => {
  const filter = ['experience', 'education'].includes(req.query.type) ? { type: req.query.type } : {};
  res.json(await Timeline.find(filter).sort({ startDate: -1, createdAt: -1 }));
});

// POST /api/timeline  (admin)
router.post('/', protect, async (req, res) => {
  res.status(201).json(await Timeline.create(pick(req.body)));
});

// PUT /api/timeline/:id  (admin)
router.put('/:id', protect, async (req, res) => {
  const item = await Timeline.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  if (!item) return res.status(404).json({ message: 'Entry not found' });
  res.json(item);
});

// DELETE /api/timeline/:id  (admin)
router.delete('/:id', protect, async (req, res) => {
  const item = await Timeline.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Entry not found' });
  res.json({ message: 'Deleted' });
});

module.exports = router;
