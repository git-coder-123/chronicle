// Chronicle JS – Frontend Logic

// Fallback Mock Data in case backend database API is not running/accessible
const MOCK_PROJECTS = [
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

const MOCK_MILESTONES = [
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

const SKILLS_LOG = `SKILLS MATRIX
=============
HTML5/CSS3/Vanilla JS    [██████████████████░░] 90%
Node.js & Express        [████████████████░░░░] 80%
MongoDB & Databases      [██████████████░░░░░░] 70%
RESTful API Design       [██████████████████░░] 90%
AI & Prompt Engineering  [██████████████░░░░░░] 70%`;

let portfolioProjects = [];
let portfolioMilestones = [...MOCK_MILESTONES];

// API base configurations
const API_URL = ''; // Same host (relative path calls)

// Initialize Web App
document.addEventListener('DOMContentLoaded', () => {
  fetchTimeline();
  fetchProjects().then(() => {
    initAdminPanel();
  });
  initTerminal();
  initContactForm();
});

// 1. Fetch & Render Milestones
async function fetchTimeline() {
  const timelineList = document.getElementById('timeline-list');
  try {
    const response = await fetch(`${API_URL}/api/milestones`);
    if (!response.ok) throw new Error('Network error fetching milestones.');
    const data = await response.json();
    if (data && data.length > 0) {
      portfolioMilestones = data;
    }
  } catch (err) {
    console.warn('API error: falling back to mock milestones. Server might not be running.', err);
  }
  renderTimeline(portfolioMilestones, timelineList);
}

function renderTimeline(milestones, container) {
  container.innerHTML = '';
  
  milestones.forEach(item => {
    const milestoneEl = document.createElement('div');
    milestoneEl.className = `timeline-item ${item.questStatus}`;
    
    milestoneEl.innerHTML = `
      <div class="timeline-badge">${item.badgeIcon}</div>
      <div class="timeline-content">
        <span class="timeline-status-tag ${item.questStatus}">${item.questStatus}</span>
        <span class="timeline-year">${item.year}</span>
        <h3 class="timeline-title-text">${item.title}</h3>
        <p class="timeline-subtitle-text">${item.subtitle}</p>
        <p class="timeline-desc">${item.description}</p>
      </div>
    `;
    container.appendChild(milestoneEl);
  });

  // Setup scroll animations revealing milestone cards
  setupScrollAnimation();
}

// 2. Fetch & Render Projects
async function fetchProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  try {
    const response = await fetch(`${API_URL}/api/projects`);
    if (!response.ok) throw new Error('Network error fetching projects.');
    const data = await response.json();
    if (data && data.length > 0) {
      portfolioProjects = data;
      isOfflineMode = false;
    }
  } catch (err) {
    console.warn('API error: falling back to mock projects. Server might not be running.', err);
    isOfflineMode = true;
    
    // Load local storage if exists, otherwise fallback to defaults
    const localProjects = localStorage.getItem('chronicle_projects');
    if (localProjects) {
      portfolioProjects = JSON.parse(localProjects);
    } else {
      portfolioProjects = [...MOCK_PROJECTS];
      localStorage.setItem('chronicle_projects', JSON.stringify(portfolioProjects));
    }
  }
  renderProjects(portfolioProjects, projectsGrid);
}

function renderProjects(projects, container) {
  container.innerHTML = '';
  
  projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card glass-panel';
    
    const tagsHTML = project.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('');
    const linksHTML = `
      <div class="project-links">
        ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link">GitHub ↗</a>` : ''}
        ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="project-link">Live ↗</a>` : ''}
        <span class="project-command-badge">${project.terminalCommand}</span>
      </div>
    `;

    projectCard.innerHTML = `
      <div class="project-header">
        <div class="project-icon">📂</div>
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">${tagsHTML}</div>
      ${linksHTML}
    `;
    
    container.appendChild(projectCard);
  });
}

// 3. Scroll Intersection Observer API
function setupScrollAnimation() {
  const timelineCards = document.querySelectorAll('.timeline-content');
  
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  timelineCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
  });
}

// 4. Interactive Terminal Console Emulator
function initTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  const terminalInput = document.getElementById('terminal-input');
  
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const commandString = terminalInput.value.trim();
      terminalInput.value = '';
      
      if (commandString.length > 0) {
        executeCommand(commandString, terminalBody);
      }
    }
  });

  // Clicking anywhere inside terminal focuses input
  document.querySelector('.terminal-container').addEventListener('click', () => {
    terminalInput.focus();
  });
}

function writeTermLine(text, cssClass = '', body) {
  const line = document.createElement('div');
  line.className = `terminal-line ${cssClass}`;
  line.textContent = text;
  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
}

function executeCommand(cmdLine, body) {
  // Echo input
  writeTermLine(`guest@chronicle:~$ ${cmdLine}`, 'term-dim', body);
  
  const args = cmdLine.split(' ');
  const command = args[0].toLowerCase();
  const target = args.slice(1).join(' ').trim();

  switch (command) {
    case 'help':
      writeTermLine('Available Commands:', 'term-highlight', body);
      writeTermLine('  help            - Display all operations', '', body);
      writeTermLine('  projects        - List projects inside remote MongoDB database', '', body);
      writeTermLine('  run [project]   - Inspect repository info. e.g. "run aether"', '', body);
      writeTermLine('  skills          - Load capabilities metric chart', '', body);
      writeTermLine('  timeline        - Display career milestones summary', '', body);
      writeTermLine('  clear           - Wipe console screen buffer', '', body);
      break;

    case 'clear':
      body.innerHTML = '';
      break;

    case 'skills':
      writeTermLine(SKILLS_LOG, 'term-highlight', body);
      break;

    case 'projects':
      writeTermLine('Connecting to portfolio repository schema...', 'term-dim', body);
      setTimeout(() => {
        writeTermLine(`Found ${portfolioProjects.length} repositories matching query:`, 'term-highlight', body);
        portfolioProjects.forEach(p => {
          writeTermLine(`  - ${p.title} (Use Command: "${p.terminalCommand}")`, '', body);
        });
      }, 300);
      break;

    case 'run':
      if (!target) {
        writeTermLine('Error: Must specify a target repository project name. Usage: "run aether"', 'term-pink', body);
        break;
      }
      
      const foundProject = portfolioProjects.find(p => 
        p.title.toLowerCase().includes(target.toLowerCase()) || 
        p.terminalCommand.toLowerCase().includes(target.toLowerCase())
      );

      if (foundProject) {
        writeTermLine(`Initializing virtual container for "${foundProject.title}"...`, 'term-dim', body);
        setTimeout(() => {
          writeTermLine(foundProject.terminalOutput, 'term-highlight', body);
        }, 400);
      } else {
        writeTermLine(`Error: Project container "${target}" not found. Type "projects" to view matching database listings.`, 'term-pink', body);
      }
      break;

    case 'timeline':
      writeTermLine('Career Quests Overview:', 'term-highlight', body);
      portfolioMilestones.forEach(m => {
        const badge = m.questStatus === 'completed' ? '[x]' : (m.questStatus === 'in-progress' ? '[/]' : '[ ]');
        writeTermLine(`  ${badge} ${m.year} - ${m.title} (${m.subtitle})`, '', body);
      });
      break;

    default:
      writeTermLine(`Shell command not recognized: "${command}". Type "help" to view directories.`, 'term-pink', body);
  }
}

// 5. Contact Form Submissions Handler
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const text = document.getElementById('contact-message').value;
    
    feedback.textContent = 'Sending communication data...';
    feedback.className = 'form-feedback';
    
    const payload = { name, email, text };
    
    try {
      const response = await fetch(`${API_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        feedback.textContent = 'Quest completed! Message stored safely in MongoDB.';
        feedback.className = 'form-feedback success';
        form.reset();
      } else {
        throw new Error(data.error || 'Server rejected message.');
      }
    } catch (err) {
      console.warn('API error submitting message. Saving locally to localStorage.', err);
      
      // Fallback: Save local copies
      const savedMessages = JSON.parse(localStorage.getItem('chronicle_messages') || '[]');
      savedMessages.push({ ...payload, timestamp: new Date() });
      localStorage.setItem('chronicle_messages', JSON.stringify(savedMessages));
      
      feedback.textContent = 'Quest completed offline! Message cached locally in browser Storage.';
      feedback.className = 'form-feedback success';
      form.reset();
    }
  });
}

// 6. Admin Panel CRUD Actions & Offline Fallbacks
let authToken = sessionStorage.getItem('admin_token') || '';
let isOfflineMode = false;

function initAdminPanel() {
  const triggerBtn = document.getElementById('admin-trigger-btn');
  const closeBtn = document.getElementById('admin-close-btn');
  const panel = document.getElementById('admin-panel');
  
  const authSection = document.getElementById('admin-auth-section');
  const passwordInput = document.getElementById('admin-password-input');
  const loginBtn = document.getElementById('admin-login-btn');
  const authFeedback = document.getElementById('admin-auth-feedback');
  
  const crudSection = document.getElementById('admin-crud-section');
  const logoutBtn = document.getElementById('admin-logout-btn');
  const addProjectBtn = document.getElementById('admin-add-project-btn');
  const projectsList = document.getElementById('admin-projects-list');
  
  const editorForm = document.getElementById('project-editor-form');
  const formTitle = document.getElementById('editor-form-title');
  const editId = document.getElementById('edit-project-id');
  const editTitle = document.getElementById('edit-project-title');
  const editDesc = document.getElementById('edit-project-description');
  const editTags = document.getElementById('edit-project-tags');
  const editGithub = document.getElementById('edit-project-github');
  const editLive = document.getElementById('edit-project-live');
  const editCommand = document.getElementById('edit-project-command');
  const editOutput = document.getElementById('edit-project-output');
  const cancelBtn = document.getElementById('cancel-project-btn');

  // Toggle Panel
  triggerBtn.addEventListener('click', () => {
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
      passwordInput.focus();
      checkAuthStatus();
    }
  });
  
  closeBtn.addEventListener('click', () => {
    panel.classList.add('hidden');
  });

  // Login handler
  loginBtn.addEventListener('click', async () => {
    const password = passwordInput.value;
    authFeedback.textContent = 'Verifying credentials...';
    authFeedback.className = 'form-feedback';

    if (isOfflineMode) {
      // Offline fallback simple auth
      if (password === 'admin123') {
        authToken = 'admin123';
        sessionStorage.setItem('admin_token', authToken);
        authFeedback.textContent = 'Authenticated in offline container mode!';
        authFeedback.className = 'form-feedback success';
        passwordInput.value = '';
        setTimeout(checkAuthStatus, 500);
      } else {
        authFeedback.textContent = 'Authentication failed. Invalid password.';
        authFeedback.className = 'form-feedback error';
      }
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        authToken = password;
        sessionStorage.setItem('admin_token', authToken);
        authFeedback.textContent = 'Access granted!';
        authFeedback.className = 'form-feedback success';
        passwordInput.value = '';
        setTimeout(checkAuthStatus, 500);
      } else {
        throw new Error(data.error || 'Authentication rejected.');
      }
    } catch (err) {
      console.warn('Authentication API error. Checking for local override.', err);
      // Fallback local auth if server down
      if (password === 'admin123') {
        authToken = 'admin123';
        sessionStorage.setItem('admin_token', authToken);
        authFeedback.textContent = 'Authenticated locally (offline fallback).';
        authFeedback.className = 'form-feedback success';
        passwordInput.value = '';
        setTimeout(checkAuthStatus, 500);
      } else {
        authFeedback.textContent = 'Authentication failed.';
        authFeedback.className = 'form-feedback error';
      }
    }
  });

  // Logout handler
  logoutBtn.addEventListener('click', () => {
    authToken = '';
    sessionStorage.removeItem('admin_token');
    checkAuthStatus();
  });

  // Show/Hide blocks based on token presence
  function checkAuthStatus() {
    if (authToken) {
      authSection.classList.add('hidden');
      crudSection.classList.remove('hidden');
      renderAdminProjectsList();
    } else {
      authSection.classList.remove('hidden');
      crudSection.classList.add('hidden');
      editorForm.classList.add('hidden');
    }
  }

  // Populate list of projects inside Admin Drawer
  function renderAdminProjectsList() {
    projectsList.innerHTML = '';
    portfolioProjects.forEach(p => {
      const item = document.createElement('div');
      item.className = 'admin-project-item';
      
      const titleSpan = document.createElement('span');
      titleSpan.textContent = p.title;
      
      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'admin-item-actions';
      
      const editBtn = document.createElement('button');
      editBtn.className = 'btn-text edit';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => openEditor(p));
      
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn-text delete';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => deleteProject(p));
      
      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(deleteBtn);
      
      item.appendChild(titleSpan);
      item.appendChild(actionsDiv);
      projectsList.appendChild(item);
    });
  }

  // Edit / Create Form Toggle
  addProjectBtn.addEventListener('click', () => {
    editorForm.classList.remove('hidden');
    formTitle.textContent = 'Create Project';
    editId.value = '';
    editorForm.reset();
  });
  
  cancelBtn.addEventListener('click', () => {
    editorForm.classList.add('hidden');
    editorForm.reset();
  });

  function openEditor(project) {
    editorForm.classList.remove('hidden');
    formTitle.textContent = 'Update Project';
    
    // We map project._id for database items, or use title/index for local mock ones
    editId.value = project._id || project.title;
    editTitle.value = project.title;
    editDesc.value = project.description;
    editTags.value = project.tags.join(', ');
    editGithub.value = project.githubUrl || '';
    editLive.value = project.liveUrl || '';
    editCommand.value = project.terminalCommand;
    editOutput.value = project.terminalOutput;
    
    editorForm.scrollIntoView({ behavior: 'smooth' });
  }

  // Save Project Handler
  editorForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = editId.value;
    const title = editTitle.value;
    const description = editDesc.value;
    const tags = editTags.value.split(',').map(t => t.trim()).filter(t => t.length > 0);
    const githubUrl = editGithub.value;
    const liveUrl = editLive.value;
    const terminalCommand = editCommand.value;
    const terminalOutput = editOutput.value;
    
    const payload = { title, description, tags, githubUrl, liveUrl, terminalCommand, terminalOutput };
    
    if (isOfflineMode || !id || id.startsWith('mock_') || !id.match(/^[0-9a-fA-F]{24}$/)) {
      // Local CRUD execution if MongoDB not connected or item is mock
      if (id) {
        // Edit existing project
        const index = portfolioProjects.findIndex(p => (p._id === id || p.title === id));
        if (index !== -1) {
          portfolioProjects[index] = { ...portfolioProjects[index], ...payload };
        }
      } else {
        // Create new project locally
        const newProj = { _id: 'mock_' + Date.now(), ...payload };
        portfolioProjects.push(newProj);
      }
      
      localStorage.setItem('chronicle_projects', JSON.stringify(portfolioProjects));
      postSaveCallback();
      return;
    }

    try {
      let response;
      if (id) {
        // Update via Database API
        response = await fetch(`${API_URL}/api/projects/${id}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': authToken
          },
          body: JSON.stringify(payload)
        });
      } else {
        // Create via Database API
        response = await fetch(`${API_URL}/api/projects`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': authToken
          },
          body: JSON.stringify(payload)
        });
      }
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server request failed.');
      }
      
      // Reload database values
      await fetchProjects();
      postSaveCallback();
    } catch (err) {
      console.warn('API error saving project. Overriding to local mock fallback storage.', err);
      // Save locally as override
      if (id) {
        const index = portfolioProjects.findIndex(p => (p._id === id || p.title === id));
        if (index !== -1) {
          portfolioProjects[index] = { ...portfolioProjects[index], ...payload };
        }
      } else {
        const newProj = { _id: 'mock_' + Date.now(), ...payload };
        portfolioProjects.push(newProj);
      }
      localStorage.setItem('chronicle_projects', JSON.stringify(portfolioProjects));
      postSaveCallback();
    }
  });

  function postSaveCallback() {
    // Redraw grids and terminal console buffers
    renderProjects(portfolioProjects, document.getElementById('projects-grid'));
    renderAdminProjectsList();
    editorForm.classList.add('hidden');
    editorForm.reset();
  }

  // Delete Project Handler
  async function deleteProject(project) {
    if (!confirm(`Are you sure you want to delete "${project.title}"?`)) return;
    
    const id = project._id;
    if (isOfflineMode || !id || id.startsWith('mock_') || !id.match(/^[0-9a-fA-F]{24}$/)) {
      // Local storage delete
      portfolioProjects = portfolioProjects.filter(p => p !== project);
      localStorage.setItem('chronicle_projects', JSON.stringify(portfolioProjects));
      postSaveCallback();
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': authToken }
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server delete failed.');
      }
      
      await fetchProjects();
      postSaveCallback();
    } catch (err) {
      console.warn('API error deleting project. Overriding to local deletion.', err);
      portfolioProjects = portfolioProjects.filter(p => p !== project);
      localStorage.setItem('chronicle_projects', JSON.stringify(portfolioProjects));
      postSaveCallback();
    }
  }
}

