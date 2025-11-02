const express = require('express');
const router = express.Router();
const { db } = require('../../firebaseAdmin');

// Get all members (public)
router.get('/', async (req, res) => {
  try {
    console.log('Fetching members from Firestore...');
    const membersSnapshot = await db.collection('members')
      .where('isActive', '==', true)
      .get();
    
    const members = [];
    membersSnapshot.forEach(doc => {
      members.push({ id: doc.id, ...doc.data() });
    });
    
    console.log(`Found ${members.length} members`);
    res.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add new member
router.post('/', async (req, res) => {
  try {
    const { name, email, role, department } = req.body;
    
    if (!name || !email || !role) {
      return res.status(400).json({ error: 'Name, email, and role are required' });
    }
    
    const memberData = {
      name,
      email,
      role,
      department: department || 'Not specified',
      isActive: true,
      joinDate: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('members').add(memberData);
    console.log('New member added:', docRef.id);
    
    res.json({ 
      id: docRef.id, 
      message: 'Member added successfully',
      member: { id: docRef.id, ...memberData }
    });
  } catch (error) {
    console.error('Error adding member:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update member
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    await db.collection('members').doc(id).update(updateData);
    res.json({ message: 'Member updated successfully' });
  } catch (error) {
    console.error('Error updating member:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete member (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('members').doc(id).update({ isActive: false });
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;