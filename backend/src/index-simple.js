const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ========== ROOT ROUTES ==========

// Root route - FIXES "Cannot GET /"
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Welcome to SDS Portal Backend!',
    description: 'This is the backend API for Software Development Section Portal',
    version: '1.0.0',
    documentation: 'Visit /api for available endpoints',
    endpoints: {
      api: '/api',
      test: '/api/test', 
      health: '/api/health',
      members: '/api/members',
      projects: '/api/projects',
      events: '/api/events',
      reports: '/api/reports'
    },
    timestamp: new Date().toISOString()
  });
});

// API root route - FIXES "Cannot GET /api"
app.get('/api', (req, res) => {
  res.json({
    message: '🚀 SDS Portal Backend API is running!',
    version: '1.0.0',
    endpoints: {
      members: '/api/members',
      projects: '/api/projects', 
      events: '/api/events',
      reports: '/api/reports',
      auth: '/api/auth',
      test: '/api/test',
      health: '/api/health'
    },
    timestamp: new Date().toISOString()
  });
});

// ========== MOCK DATA ==========

const mockMembers = [
  { id: '1', name: 'John Doe', email: 'john@college.edu', role: 'President', department: 'Computer Science', joinDate: '2024-01-01', isActive: true },
  { id: '2', name: 'Jane Smith', email: 'jane@college.edu', role: 'Vice President', department: 'Software Engineering', joinDate: '2024-01-15', isActive: true },
  { id: '3', name: 'Mike Johnson', email: 'mike@college.edu', role: 'Technical Lead', department: 'IT', joinDate: '2024-02-01', isActive: true }
];

const mockProjects = [
  { id: '1', title: 'E-Learning Platform', description: 'Interactive online learning system', status: 'active', visibility: 'public', createdAt: '2024-01-01', isActive: true },
  { id: '2', title: 'Task Management App', description: 'Productivity app for team collaboration', status: 'completed', visibility: 'public', createdAt: '2024-01-10', isActive: true },
  { id: '3', title: 'AI Chatbot', description: 'Intelligent customer service chatbot', status: 'active', visibility: 'public', createdAt: '2024-02-01', isActive: true }
];

const mockEvents = [
  { id: '1', title: 'Web Development Workshop', description: 'Learn HTML, CSS, and JavaScript basics', date: '2024-01-15', location: 'CS Lab 101', createdAt: '2024-01-01' },
  { id: '2', title: 'Hackathon 2024', description: '24-hour coding competition', date: '2024-02-20', location: 'Main Auditorium', createdAt: '2024-01-20' }
];

const mockReports = [
  { id: '1', name: 'Q1 2024 Project Report', description: 'Quarterly progress report', uploadDate: '2024-03-31', fileUrl: '' },
  { id: '2', name: 'Hackathon Results', description: 'Final results and participant feedback', uploadDate: '2024-02-25', fileUrl: '' }
];

// ========== API ROUTES ==========

// Test route
app.get('/api/test', (req, res) => {
  res.json({ 
    message: '✅ Backend is working perfectly!',
    status: 'success'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'SDS Portal Backend',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Data routes
app.get('/api/members', (req, res) => {
  console.log('📞 GET /api/members called');
  res.json(mockMembers);
});

app.get('/api/projects', (req, res) => {
  console.log('📞 GET /api/projects called');
  res.json(mockProjects);
});

app.get('/api/events', (req, res) => {
  console.log('📞 GET /api/events called');
  res.json(mockEvents);
});

app.get('/api/reports', (req, res) => {
  console.log('📞 GET /api/reports called');
  res.json(mockReports);
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  console.log('📞 POST /api/auth/login called', req.body);
  const { email, password, userType } = req.body;
  
  const user = {
    email,
    role: userType,
    id: Math.random().toString(36).substr(2, 9),
    name: userType === 'admin' ? 'Admin User' : 'Faculty Advisor'
  };
  
  res.json({ 
    success: true, 
    user,
    message: `Logged in as ${userType}`
  });
});

app.get('/api/auth/role', (req, res) => {
  res.json({ role: req.query.role || 'admin' });
});

// Add new member
app.post('/api/members', (req, res) => {
  console.log('📞 POST /api/members called', req.body);
  const newMember = { 
    id: Date.now().toString(), 
    ...req.body, 
    joinDate: new Date().toISOString(),
    isActive: true,
    createdAt: new Date().toISOString()
  };
  mockMembers.push(newMember);
  res.json({ 
    message: 'Member added successfully', 
    member: newMember 
  });
});

// Add new project
app.post('/api/projects', (req, res) => {
  console.log('📞 POST /api/projects called', req.body);
  const newProject = { 
    id: Date.now().toString(), 
    ...req.body, 
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isActive: true,
    visibility: 'public'
  };
  mockProjects.push(newProject);
  res.json({ 
    message: 'Project added successfully', 
    project: newProject 
  });
});

// Add new event
app.post('/api/events', (req, res) => {
  console.log('📞 POST /api/events called', req.body);
  const newEvent = { 
    id: Date.now().toString(), 
    ...req.body, 
    createdAt: new Date().toISOString()
  };
  mockEvents.push(newEvent);
  res.json({ 
    message: 'Event added successfully', 
    event: newEvent 
  });
});

// Add new report
app.post('/api/reports', (req, res) => {
  console.log('📞 POST /api/reports called', req.body);
  const newReport = { 
    id: Date.now().toString(), 
    ...req.body, 
    uploadDate: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };
  mockReports.push(newReport);
  res.json({ 
    message: 'Report added successfully', 
    report: newReport 
  });
});

// Delete operations
app.delete('/api/members/:id', (req, res) => {
  console.log('📞 DELETE /api/members called', req.params.id);
  const index = mockMembers.findIndex(m => m.id === req.params.id);
  if (index !== -1) {
    mockMembers.splice(index, 1);
    res.json({ message: 'Member deleted successfully' });
  } else {
    res.status(404).json({ error: 'Member not found' });
  }
});

app.delete('/api/projects/:id', (req, res) => {
  console.log('📞 DELETE /api/projects called', req.params.id);
  const index = mockProjects.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    mockProjects.splice(index, 1);
    res.json({ message: 'Project deleted successfully' });
  } else {
    res.status(404).json({ error: 'Project not found' });
  }
});

app.delete('/api/events/:id', (req, res) => {
  console.log('📞 DELETE /api/events called', req.params.id);
  const index = mockEvents.findIndex(e => e.id === req.params.id);
  if (index !== -1) {
    mockEvents.splice(index, 1);
    res.json({ message: 'Event deleted successfully' });
  } else {
    res.status(404).json({ error: 'Event not found' });
  }
});

// ========== SERVER START ==========

// Find available port
const findAvailablePort = (startPort) => {
  return new Promise((resolve) => {
    const server = require('net').createServer();
    
    server.listen(startPort, () => {
      server.close(() => resolve(startPort));
    });
    
    server.on('error', () => {
      resolve(findAvailablePort(startPort + 1));
    });
  });
};

// Start server with available port
findAvailablePort(5000).then(port => {
  app.listen(port, () => {
    console.log('='.repeat(60));
    console.log(' SDS PORTAL BACKEND STARTED SUCCESSFULLY!');
    console.log('='.repeat(60));
    console.log(` Port: ${port}`);
    console.log(` Base URL: http://localhost:${port}`);
    console.log(` API Root: http://localhost:${port}/api`);
    console.log(` Health: http://localhost:${port}/api/health`);
    console.log(` Test: http://localhost:${port}/api/test`);
    console.log('='.repeat(60));
    console.log(' Available Endpoints:');
    console.log('    GET    /              - Welcome page');
    console.log('    GET    /api           - API documentation');
    console.log('    GET    /api/members   - Get all members');
    console.log('    GET    /api/projects  - Get all projects');
    console.log('    GET    /api/events    - Get all events');
    console.log('    GET    /api/reports   - Get all reports');
    console.log('    POST   /api/auth/login - User login');
    console.log('    POST   /api/members    - Add new member');
    console.log('    POST   /api/projects   - Add new project');
    console.log('='.repeat(60));
  });
});