const mongoose = require('mongoose');

// One collection for both work experience and education entries
const timelineSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['experience', 'education'], required: true },
    title: { type: String, required: true, trim: true }, // job title or degree
    organization: { type: String, required: true, trim: true }, // company or college
    location: { type: String, default: '', trim: true },
    startDate: { type: String, default: '' }, // "YYYY-MM"
    endDate: { type: String, default: '' }, // "YYYY-MM", empty = Present
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Timeline', timelineSchema);
