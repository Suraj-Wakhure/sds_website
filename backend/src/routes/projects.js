const express = require('express');
const router = express.Router();
const { db } = require('../../firebaseAdmin');

// Get all projects (public)
router.get('/', async (req, res) => {
  try {
    console.log('Fetching projects from Firestore...');
    const projectsSnapshot = await db.collection('projects')
      .where('isActive', '==', true)
      .get();
    
    const projects = [];
    projectsSnapshot.forEach(doc => {
      projects.push({ id: doc.id, ...doc.data() });
    });
    
    console.log(`Found ${projects.length} projects`);
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add new project
router.post('/', async (req, res) => {
  try {
    const { title, description, status, techStack } = req.body;
    
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }
    
    const projectData = {
      title,
      description,
      status: status || 'active',
      techStack: techStack || [],
      isActive: true,
      visibility: 'public',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('projects').add(projectData);
    console.log('New project added:', docRef.id);
    
    res.json({ 
      id: docRef.id, 
      message: 'Project added successfully',
      project: { id: docRef.id, ...projectData }
    });
  } catch (error) {
    console.error('Error adding project:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update project
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = {
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('projects').doc(id).update(updateData);
    res.json({ message: 'Project updated successfully' });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete project
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('projects').doc(id).update({ isActive: false });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;