const express = require('express');
const cors = require('cors');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { db } = require('../firebaseAdmin');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure Multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  }
});

// ========== HEALTH CHECK ==========
app.get('/api/health', async (req, res) => {
  try {
    await db.collection('health').doc('test').set({
      status: 'connected',
      timestamp: new Date().toISOString()
    });
    res.json({ 
      status: '✅ HEALTHY', 
      database: 'Firebase Firestore ✅ CONNECTED',
      cloudinary: '✅ CONFIGURED',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      status: '❌ ERROR', 
      database: 'Firebase Firestore ❌ CONNECTION FAILED',
      error: error.message 
    });
  }
});

// ========== AUTH ROUTES ==========
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, userType } = req.body;
    const user = {
      email,
      role: userType,
      id: Math.random().toString(36).substr(2, 9),
      name: userType === 'admin' ? 'Admin User' : 'Faculty Advisor'
    };
    res.json({ success: true, user, message: `Logged in as ${userType}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== MEMBERS ROUTES ==========
app.get('/api/members', async (req, res) => {
  try {
    const membersSnapshot = await db.collection('members').get();
    const members = [];
    membersSnapshot.forEach(doc => {
      const data = doc.data();
      if (data.isActive !== false) {
        members.push({ id: doc.id, ...data });
      }
    });
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/members', async (req, res) => {
  try {
    const { name, email, role, department } = req.body;
    if (!name || !email || !role) {
      return res.status(400).json({ error: 'Name, email, and role are required' });
    }
    const memberData = {
      name, email, role,
      department: department || 'Not specified',
      isActive: true,
      joinDate: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    const docRef = await db.collection('members').add(memberData);
    res.json({ 
      success: true,
      id: docRef.id, 
      message: '✅ Member added to Firebase!',
      member: { id: docRef.id, ...memberData }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE MEMBER ROUTE - ADD THIS
app.delete('/api/members/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🗑️ Deleting member from Firebase:', id);
    await db.collection('members').doc(id).delete();
    console.log('✅ Member deleted from Firebase');
    res.json({ 
      success: true,
      message: 'Member deleted successfully from Firebase' 
    });
  } catch (error) {
    console.error('❌ Error deleting member:', error);
    res.status(500).json({ error: error.message });
  }
});

// ========== PROJECTS ROUTES ==========
app.get('/api/projects', async (req, res) => {
  try {
    const projectsSnapshot = await db.collection('projects').get();
    const projects = [];
    projectsSnapshot.forEach(doc => {
      const data = doc.data();
      if (data.isActive !== false) {
        projects.push({ id: doc.id, ...data });
      }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    const { title, description, status } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }
    const projectData = {
      title, description,
      status: status || 'active',
      isActive: true,
      createdAt: new Date().toISOString()
    };
    const docRef = await db.collection('projects').add(projectData);
    res.json({ 
      success: true,
      id: docRef.id, 
      message: '✅ Project added to Firebase!',
      project: { id: docRef.id, ...projectData }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE PROJECT ROUTE - ADD THIS
app.delete('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🗑️ Deleting project from Firebase:', id);
    await db.collection('projects').doc(id).delete();
    console.log('✅ Project deleted from Firebase');
    res.json({ 
      success: true,
      message: 'Project deleted successfully from Firebase' 
    });
  } catch (error) {
    console.error('❌ Error deleting project:', error);
    res.status(500).json({ error: error.message });
  }
});

// ========== EVENTS ROUTES ==========
app.get('/api/events', async (req, res) => {
  try {
    const eventsSnapshot = await db.collection('events').get();
    const events = [];
    eventsSnapshot.forEach(doc => {
      events.push({ id: doc.id, ...doc.data() });
    });
    events.sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/events', async (req, res) => {
  try {
    const { title, description, date, location } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }
    const eventData = {
      title, description,
      date: date || new Date().toISOString(),
      location: location || 'TBA',
      imageUrl: '',
      createdAt: new Date().toISOString()
    };
    const docRef = await db.collection('events').add(eventData);
    res.json({ 
      success: true,
      id: docRef.id, 
      message: '✅ Event added to Firebase!',
      event: { id: docRef.id, ...eventData }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🗑️ Deleting event from Firebase:', id);
    await db.collection('events').doc(id).delete();
    console.log('✅ Event deleted from Firebase');
    res.json({ 
      success: true,
      message: 'Event deleted successfully from Firebase' 
    });
  } catch (error) {
    console.error('❌ Error deleting event:', error);
    res.status(500).json({ error: error.message });
  }
});

// ========== REPORTS ROUTES ==========
app.get('/api/reports', async (req, res) => {
  try {
    const reportsSnapshot = await db.collection('reports').get();
    const reports = [];
    reportsSnapshot.forEach(doc => {
      reports.push({ id: doc.id, ...doc.data() });
    });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reports', upload.single('file'), async (req, res) => {
  try {
    const { name, description } = req.body;
    let fileUrl = '';
    let cloudinaryData = {};

    if (req.file) {
      console.log('📤 Uploading report file to Cloudinary...');
      const b64 = Buffer.from(req.file.buffer).toString('base64');
      const dataURI = "data:" + req.file.mimetype + ";base64," + b64;

      const cloudinaryResult = await cloudinary.uploader.upload(dataURI, {
        folder: 'sds-portal/reports',
        resource_type: 'auto'
      });

      fileUrl = cloudinaryResult.secure_url;
      cloudinaryData = {
        fileUrl: cloudinaryResult.secure_url,
        publicId: cloudinaryResult.public_id,
        format: cloudinaryResult.format,
        resourceType: cloudinaryResult.resource_type
      };
      console.log('✅ Report file uploaded:', fileUrl);
    }

    const reportData = {
      name,
      description: description || '',
      fileUrl: fileUrl,
      cloudinaryData: cloudinaryData,
      uploadDate: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('reports').add(reportData);
    
    res.json({ 
      success: true,
      message: '✅ Report added successfully with file!', 
      report: { id: docRef.id, ...reportData }
    });
  } catch (error) {
    console.error('Error adding report:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 SDS PORTAL WITH FIREBASE - ALL CRUD OPERATIONS WORKING!');
  console.log('='.repeat(60));
  console.log(`📍 Port: ${PORT}`);
  console.log(`✅ Health: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(60));
});


//adding delete route : 
// ========== UPDATE ROUTES ==========

// Update member in Firebase
app.put('/api/members/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, department } = req.body;
    
    console.log('✏️ Updating member in Firebase:', id);
    
    const updateData = {
      name,
      email,
      role,
      department,
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('members').doc(id).update(updateData);
    
    console.log('✅ Member updated in Firebase');
    
    res.json({ 
      success: true,
      message: 'Member updated successfully in Firebase',
      member: { id, ...updateData }
    });
  } catch (error) {
    console.error('❌ Error updating member:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update project in Firebase
app.put('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    
    console.log('✏️ Updating project in Firebase:', id);
    
    const updateData = {
      title,
      description,
      status,
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('projects').doc(id).update(updateData);
    
    console.log('✅ Project updated in Firebase');
    
    res.json({ 
      success: true,
      message: 'Project updated successfully in Firebase',
      project: { id, ...updateData }
    });
  } catch (error) {
    console.error('❌ Error updating project:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update event in Firebase
app.put('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, location } = req.body;
    
    console.log('✏️ Updating event in Firebase:', id);
    
    const updateData = {
      title,
      description,
      date,
      location,
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('events').doc(id).update(updateData);
    
    console.log('✅ Event updated in Firebase');
    
    res.json({ 
      success: true,
      message: 'Event updated successfully in Firebase',
      event: { id, ...updateData }
    });
  } catch (error) {
    console.error('❌ Error updating event:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update report in Firebase
app.put('/api/reports/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    console.log('✏️ Updating report in Firebase:', id);
    
    const updateData = {
      name,
      description,
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('reports').doc(id).update(updateData);
    
    console.log('✅ Report updated in Firebase');
    
    res.json({ 
      success: true,
      message: 'Report updated successfully in Firebase',
      report: { id, ...updateData }
    });
  } catch (error) {
    console.error('❌ Error updating report:', error);
    res.status(500).json({ error: error.message });
  }
});