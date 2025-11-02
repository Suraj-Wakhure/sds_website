const { db } = require('../utils/firestore');
const { uploadBuffer } = require('../utils/cloudinary');
const COLLECTION = 'projects';

async function listProjects(req,res){
  try{
    const snapshot = await db().collection(COLLECTION).orderBy('createdAt','desc').get();
    const items = snapshot.docs.map(d=> ({ id: d.id, ...d.data() }));
    res.json(items);
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function addProject(req,res){
  try{
    const data = JSON.parse(JSON.stringify(req.body || {}));
    if(req.file){
      const result = await uploadBuffer(req.file.buffer, 'projects');
      data.coverImage = result.secure_url;
      data.coverImage_public_id = result.public_id;
    }
    data.createdAt = new Date();
    const ref = await db().collection(COLLECTION).add(data);
    res.json({ id: ref.id, ...data });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function updateProject(req,res){
  try{
    const id = req.params.id;
    const data = JSON.parse(JSON.stringify(req.body || {}));
    if(req.file){
      const result = await uploadBuffer(req.file.buffer, 'projects');
      data.coverImage = result.secure_url;
      data.coverImage_public_id = result.public_id;
    }
    data.updatedAt = new Date();
    await db().collection(COLLECTION).doc(id).set(data, { merge: true });
    res.json({ id, ...data });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

async function deleteProject(req,res){
  try{
    const id = req.params.id;
    await db().collection(COLLECTION).doc(id).delete();
    res.json({ success: true });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
}

module.exports = { listProjects, addProject, updateProject, deleteProject };
