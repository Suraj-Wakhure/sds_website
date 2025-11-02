const { db } = require('../utils/firestore');
const { uploadBuffer } = require('../utils/cloudinary');
const COLLECTION = 'events';

async function listEvents(req,res){
  try{
    const snapshot = await db().collection(COLLECTION).orderBy('date','desc').get();
    const items = snapshot.docs.map(d=> ({ id: d.id, ...d.data() }));
    res.json(items);
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function addEvent(req,res){
  try{
    const data = JSON.parse(JSON.stringify(req.body || {}));
    data.images = data.images || [];
    if(req.files && req.files.length){
      const uploads = await Promise.all(req.files.map(f=> uploadBuffer(f.buffer, 'events')));
      data.images = uploads.map(u=> u.secure_url);
    }
    data.createdAt = new Date();
    const ref = await db().collection(COLLECTION).add(data);
    res.json({ id: ref.id, ...data });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function updateEvent(req,res){
  try{
    const id = req.params.id;
    const data = JSON.parse(JSON.stringify(req.body || {}));
    if(req.files && req.files.length){
      const uploads = await Promise.all(req.files.map(f=> uploadBuffer(f.buffer, 'events')));
      data.images = uploads.map(u=> u.secure_url);
    }
    data.updatedAt = new Date();
    await db().collection(COLLECTION).doc(id).set(data, { merge: true });
    res.json({ id, ...data });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function deleteEvent(req,res){
  try{
    const id = req.params.id;
    await db().collection(COLLECTION).doc(id).delete();
    res.json({ success: true });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

module.exports = { addEvent, listEvents, updateEvent, deleteEvent };
