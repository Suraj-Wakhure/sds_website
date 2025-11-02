const admin = require('firebase-admin');
const path = require('path');

function initFirebase(){
  try{
    const serviceAccountPath = process.env.SERVICE_ACCOUNT_PATH || path.join(process.cwd(),'serviceAccountKey.json');
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: process.env.FIREBASE_PROJECT_ID || serviceAccount.project_id
    });
    console.log('Firebase initialized');
  }catch(e){
    console.warn('Firebase initialization warning:', e.message);
  }
}

const db = () => admin.firestore();

module.exports = { initFirebase, db, admin };
