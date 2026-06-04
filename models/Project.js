const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: [{ type: String }],
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  terminalCommand: { type: String, required: true, unique: true },
  terminalOutput: { type: String, required: true }
});

module.exports = mongoose.model('Project', ProjectSchema);
