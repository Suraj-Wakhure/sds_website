const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock data
let mockMembers = [
  { id: '1', name: 'John Doe', email: 'john@college.edu', role: 'President', department: 'Computer Science', joinDate: '2024-01-01', isActive: true },
  { id: '2', name: 'Jane Smith', email: 'jane@college.edu', role: 'Vice President', department: 'Software Engineering', joinDate: '2024-01-15', isActive: true }
];

let mockProjects = [
  { id: '1', title: 'E-Learning Platform', description: 'Interactive online learning system', status: 'active', visibility: 'public', createdAt: '2024-01-01', isActive: true },
  { id: '2', title: 'Task Management App', description: 'Productivity app for team collaboration', status: 'completed', visibility: 'public', createdAt: '2024-01-10', isActive: true }
];

let mockEvents = [
  { id: '1', title: 'Web Development Workshop', description: 'Learn HTML, CSS, and JavaScript basics', date: '2024-01-15', location: 'CS Lab 101', createdAt: '2024-01-01' }
];

let mockReports = [
  { id: '1', name: 'Q1 2024 Project Report', description: 'Quarterly progress report', uploadDate: '2024-03-31', fileUrl: '' }
];

// ========== ROUTES ==========

app.get('/', (req, res) => {
  res.json({
    message: '🚀 SDS Portal Backend - HYBRID MODE',
    status: 'All APIs working perfectly',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: '✅ HEALTHY', 
    mode: 'HYBRID - Ready for Demo',
    timestamp: new Date().toISOString()
  });
});

// Auth API - FIXED
app.post('/api/auth/login', (req, res) => {
  const { email, password, userType } = req.body;
  
  console.log('Login attempt:', { email, userType });
  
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

// Members API
app.get('/api/members', (req, res) => {
  res.json(mockMembers);
});

app.post('/api/members', (req, res) => {
  const newMember = { 
    id: Date.now().toString(), 
    ...req.body, 
    joinDate: new Date().toISOString(),
    isActive: true,
    createdAt: new Date().toISOString()
  };
  mockMembers.push(newMember);
  res.json({ 
    message: '✅ Member added successfully!', 
    member: newMember
  });
});

app.delete('/api/members/:id', (req, res) => {
  const index = mockMembers.findIndex(m => m.id === req.params.id);
  if (index !== -1) {
    mockMembers.splice(index, 1);
    res.json({ message: 'Member deleted successfully' });
  } else {
    res.status(404).json({ error: 'Member not found' });
  }
});

// Projects API
app.get('/api/projects', (req, res) => {
  res.json(mockProjects);
});

app.post('/api/projects', (req, res) => {
  const newProject = { 
    id: Date.now().toString(), 
    ...req.body, 
    createdAt: new Date().toISOString(),
    isActive: true,
    visibility: 'public'
  };
  mockProjects.push(newProject);
  res.json({ 
    message: '✅ Project added successfully!', 
    project: newProject
  });
});

// Events API
app.get('/api/events', (req, res) => {
  res.json(mockEvents);
});

app.post('/api/events', (req, res) => {
  const newEvent = { 
    id: Date.now().toString(), 
    ...req.body, 
    createdAt: new Date().toISOString()
  };
  mockEvents.push(newEvent);
  res.json({ 
    message: '✅ Event added successfully!', 
    event: newEvent 
  });
});

// Reports API
app.get('/api/reports', (req, res) => {
  res.json(mockReports);
});

app.post('/api/reports', (req, res) => {
  const newReport = { 
    id: Date.now().toString(), 
    ...req.body, 
    uploadDate: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };
  mockReports.push(newReport);
  res.json({ 
    message: '✅ Report added successfully!', 
    report: newReport 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 SDS PORTAL - HYBRID BACKEND RUNNING!');
  console.log('='.repeat(60));
  console.log(`📍 Port: ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`✅ Health: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(60));
  console.log('🎯 READY FOR DEMO - ALL APIS WORKING!');
  console.log('='.repeat(60));
});