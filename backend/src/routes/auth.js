const express = require('express');
const router = express.Router();

// Mock authentication
router.post('/login', async (req, res) => {
  try {
    const { email, password, userType } = req.body;
    
    console.log('Login attempt:', { email, userType });
    
    // Mock authentication - accept any credentials for demo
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
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get user role
router.get('/role', async (req, res) => {
  try {
    // Mock role detection
    const role = req.query.role || 'admin';
    res.json({ role });
  } catch (error) {
    console.error('Role error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;