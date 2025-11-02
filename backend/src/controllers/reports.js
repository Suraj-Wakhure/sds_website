const { db } = require('../utils/firestore');
const { uploadBuffer } = require('../utils/cloudinary');
const COLLECTION = 'reports';

async function listReports(req,res){
  try{
    const snapshot = await db().collection(COLLECTION).orderBy('createdAt','desc').get();
    const items = snapshot.docs.map(d=> ({ id: d.id, ...d.data() }));
    res.json(items);
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function uploadReport(req,res){
  try{
    const data = JSON.parse(JSON.stringify(req.body || {}));
    if(!req.file) return res.status(400).json({ error: 'report file required' });
    const result = await uploadBuffer(req.file.buffer, 'reports');
    data.fileUrl = result.secure_url;
    data.file_public_id = result.public_id;
    data.createdAt = new Date();
    const ref = await db().collection(COLLECTION).add(data);
    res.json({ id: ref.id, ...data });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function downloadReport(req,res){
  try{
    const id = req.params.id;
    const doc = await db().collection(COLLECTION).doc(id).get();
    if(!doc.exists) return res.status(404).json({ error: 'Not found' });
    const data = doc.data();
    res.redirect(data.fileUrl);
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

module.exports = { uploadReport, listReports, downloadReport };
