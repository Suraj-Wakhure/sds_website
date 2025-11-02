const express = require('express');
const router = express.Router();
const { db } = require('../../firebaseAdmin');

// Get all reports
router.get('/', async (req, res) => {
  try {
    console.log('Fetching reports from Firestore...');
    const reportsSnapshot = await db.collection('reports')
      .orderBy('uploadDate', 'desc')
      .get();
    
    const reports = [];
    reportsSnapshot.forEach(doc => {
      reports.push({ id: doc.id, ...doc.data() });
    });
    
    console.log(`Found ${reports.length} reports`);
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add new report
router.post('/', async (req, res) => {
  try {
    const { name, description, fileUrl } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Report name is required' });
    }
    
    const reportData = {
      name,
      description: description || '',
      fileUrl: fileUrl || '',
      uploadDate: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('reports').add(reportData);
    console.log('New report added:', docRef.id);
    
    res.json({ 
      id: docRef.id, 
      message: 'Report added successfully',
      report: { id: docRef.id, ...reportData }
    });
  } catch (error) {
    console.error('Error adding report:', error);
    res.status(500).json({ error: error.message });
  }
});

// Download report (mock)
router.get('/:id/download', async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await db.collection('reports').doc(id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ error: 'Report not found' });
    }
    
    const report = doc.data();
    res.json({ 
      message: 'Download initiated', 
      report: report,
      downloadUrl: report.fileUrl || '/api/reports/sample.pdf',
      fileName: `${report.name}.pdf`
    });
  } catch (error) {
    console.error('Error downloading report:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;