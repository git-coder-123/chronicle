require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Milestone = require('./models/Milestone');

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/chronicle_portfolio';

const projects = [
  {
    title: 'Aether Canvas',
    description: 'An AI-powered multiplayer whiteboard built using React, WebSockets, and Gemini API integration.',
    tags: ['React', 'WebSockets', 'AI', 'Node.js'],
    githubUrl: 'https://github.com/example/aether-canvas',
    liveUrl: 'https://aether-canvas.example.com',
    terminalCommand: 'run aether',
    terminalOutput: 'AETHER CANVAS\n==============\n- Type: Web App\n- Status: Deployed\n- Tech: React, Node, WebSockets, Gemini API\n- Description: A real-time whiteboard with collaborative drawing and generative AI mindmapping.'
  },
  {
    title: 'HabitForge',
    description: 'A gamified task and habit tracking dashboard with custom analytics and automated notification routines.',
    tags: ['JavaScript', 'HTML5', 'CSS Grid', 'Express'],
    githubUrl: 'https://github.com/example/habitforge',
    liveUrl: 'https://habitforge.example.com',
    terminalCommand: 'run habitforge',
    terminalOutput: 'HABITFORGE\n==========\n- Type: Productivity Dashboard\n- Status: Production\n- Tech: JS, Express, MongoDB\n- Description: Built to gamify productivity. Tracks streaks, levels up user profiles, and logs daily metrics.'
  },
  {
    title: 'Sentient Search',
    description: 'A vector search indexing tool that parses document databases and answers natural language queries.',
    tags: ['Node.js', 'Vector DB', 'AI', 'MongoDB'],
    githubUrl: 'https://github.com/example/sentient-search',
    liveUrl: '',
    terminalCommand: 'run sentient',
    terminalOutput: 'SENTIENT SEARCH\n===============\n- Type: CLI & Backend Tool\n- Status: Open Source\n- Tech: Node.js, Vector DB, Mongoose\n- Description: Indexes unstructured text fields into high-dimensional vector representations for intelligent queries.'
  }
];

const milestones = [
  {
    year: '2023',
    title: 'The Spark',
    subtitle: 'Learned the Foundations of Web Dev',
    description: 'Fell in love with HTML/CSS layouts, discovered the magic of JavaScript event loops, and built my very first static pages.',
    questStatus: 'completed',
    badgeIcon: '⚡'
  },
  {
    year: '2024',
    title: 'Fullstack Horizon',
    subtitle: 'MERN Stack & Node.js',
    description: 'Dived deep into backends. Learned how databases connect, how APIs are structured, and built functional CRUD web applications.',
    questStatus: 'completed',
    badgeIcon: '🌐'
  },
  {
    year: '2025',
    title: 'AI Synthesis',
    subtitle: 'Integrating Intelligence',
    description: 'Incorporated LLMs and vector embedding databases into my web apps, creating autonomous agents and semantic search tools.',
    questStatus: 'in-progress',
    badgeIcon: '🤖'
  },
  {
    year: '2026',
    title: 'The Chronicle',
    subtitle: 'Next-Gen Gamified Portfolio',
    description: 'Designed and deployed this interactive space-themed terminal portfolio using custom CSS filters and glassmorphic aesthetics.',
    questStatus: 'locked',
    badgeIcon: '🛡️'
  }
];

async function seed() {
  try {
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB for seeding.');

    await Project.deleteMany({});
    console.log('Cleared Projects collection.');
    await Project.insertMany(projects);
    console.log('Seeded Projects successfully.');

    await Milestone.deleteMany({});
    console.log('Cleared Milestones collection.');
    await Milestone.insertMany(milestones);
    console.log('Seeded Milestones successfully.');

    console.log('Database seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
