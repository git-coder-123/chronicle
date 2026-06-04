require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const Project = require('./models/Project');
const Milestone = require('./models/Milestone');
const Message = require('./models/Message');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/chronicle_portfolio';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

// Admin Authentication Middleware
const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  if (!authHeader || authHeader !== adminPassword) {
    return res.status(401).json({ error: 'Unauthorized. Invalid admin password.' });
  }
  next();
};

// API Routes

// Verify admin login credentials
app.post('/api/auth', (req, res) => {
  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  if (password === adminPassword) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid password.' });
  }
});

// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Create new project
app.post('/api/projects', requireAdmin, async (req, res) => {
  try {
    const { title, description, tags, githubUrl, liveUrl, terminalCommand, terminalOutput } = req.body;
    if (!title || !description || !terminalCommand || !terminalOutput) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }
    const newProject = new Project({
      title,
      description,
      tags: tags || [],
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      terminalCommand,
      terminalOutput
    });
    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create project.' });
  }
});

// Update an existing project
app.put('/api/projects/:id', requireAdmin, async (req, res) => {
  try {
    const { title, description, tags, githubUrl, liveUrl, terminalCommand, terminalOutput } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    if (title) project.title = title;
    if (description) project.description = description;
    if (tags) project.tags = tags;
    if (githubUrl !== undefined) project.githubUrl = githubUrl;
    if (liveUrl !== undefined) project.liveUrl = liveUrl;
    if (terminalCommand) project.terminalCommand = terminalCommand;
    if (terminalOutput) project.terminalOutput = terminalOutput;
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update project.' });
  }
});

// Delete a project
app.delete('/api/projects/:id', requireAdmin, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete project.' });
  }
});

// Get all milestones
app.get('/api/milestones', async (req, res) => {
  try {
    const milestones = await Milestone.find().sort({ year: 1 });
    res.json(milestones);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch milestones' });
  }
});

// Submit a message
app.post('/api/messages', async (req, res) => {
  try {
    const { name, email, text } = req.x_body || req.body;
    if (!name || !email || !text) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const newMessage = new Message({ name, email, text });
    await newMessage.save();
    res.status(201).json({ success: true, message: 'Message stored successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to store message.' });
  }
});

// Serve frontend main page for any other route
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
