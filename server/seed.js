require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Project = require('./models/Project');
const Timeline = require('./models/Timeline');
const Post = require('./models/Post');

// Safe to run many times: it only adds what is missing and never deletes your data.

const projects = [
  {
    title: 'Leave Management System',
    description:
      'Web platform that automates employee leave requests and approvals. Employees apply and track leave history; administrators manage users and approvals. Built with the MVC pattern and secure session-based authentication.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack store with cart, checkout, order tracking and an admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Realtime Chat App',
    description: 'Group and private messaging with typing indicators, presence and message history.',
    tech: ['React', 'Express', 'Socket.io', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const timeline = [
  {
    type: 'experience',
    title: 'MERN Stack Developer Intern',
    organization: 'Your Company',
    startDate: '2025-06',
    endDate: '',
    description: 'Built REST APIs and React interfaces. Replace this with your own experience from the admin page.',
  },
  {
    type: 'education',
    title: 'Bachelor of Technology, Computer Science',
    organization: 'Your College',
    startDate: '2022-08',
    endDate: '2026-06',
    description: 'Replace this with your own education from the admin page.',
  },
];

const posts = [
  {
    title: 'Welcome to my blog',
    slug: 'welcome-to-my-blog',
    excerpt: 'Why I started this blog and what you can expect to read here.',
    tags: ['intro'],
    content:
      'This is a sample post. Open the admin dashboard, go to the Blog tab, and edit or delete it.\n\nWrite about the projects you build, the bugs you fix and what you learn. Leave a blank line between paragraphs.',
  },
];

async function addIfEmpty(Model, docs, label) {
  if (await Model.countDocuments()) return console.log(`- ${label}: already has data, skipped`);
  await Model.insertMany(docs);
  console.log(`+ ${label}: added ${docs.length} sample item(s)`);
}

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const email = (process.env.ADMIN_EMAIL || '').toLowerCase();
  if (!email || !process.env.ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env');

  if (await User.findOne({ email })) console.log(`- admin ${email}: already exists, skipped`);
  else {
    await User.create({ email, password: process.env.ADMIN_PASSWORD });
    console.log(`+ admin ${email}: created`);
  }

  await addIfEmpty(Project, projects, 'projects');
  await addIfEmpty(Timeline, timeline, 'experience & education');
  await addIfEmpty(Post, posts, 'blog posts');

  await mongoose.disconnect();
})().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
