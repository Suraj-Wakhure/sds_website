const express = require('express');
const router = express.Router();
const { db } = require('../../firebaseAdmin');

// Get all events (public)
router.get('/', async (req, res) => {
  try {
    console.log('Fetching events from Firestore...');
    const eventsSnapshot = await db.collection('events')
      .orderBy('date', 'desc')
      .get();
    
    const events = [];
    eventsSnapshot.forEach(doc => {
      events.push({ id: doc.id, ...doc.data() });
    });
    
    console.log(`Found ${events.length} events`);
    res.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add new event
router.post('/', async (req, res) => {
  try {
    const { title, description, date, location, imageUrl } = req.body;
    
    if (!title || !description || !date) {
      return res.status(400).json({ error: 'Title, description, and date are required' });
    }
    
    const eventData = {
      title,
      description,
      date,
      location: location || 'TBA',
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('events').add(eventData);
    console.log('New event added:', docRef.id);
    
    res.json({ 
      id: docRef.id, 
      message: 'Event added successfully',
      event: { id: docRef.id, ...eventData }
    });
  } catch (error) {
    console.error('Error adding event:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update event
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('events').doc(id).update(req.body);
    res.json({ message: 'Event updated successfully' });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('events').doc(id).delete();
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;