const { admin } = require('./firestore');

function verifyFirebaseToken(requiredRole){
  return async (req, res, next) => {
    try{
      const header = req.headers.authorization;
      if(!header) return res.status(401).json({ error: 'Authorization header required' });
      const token = header.replace('Bearer ', '');
      const decoded = await admin.auth().verifyIdToken(token);
      req.user = decoded;
      const userRecord = await admin.auth().getUser(decoded.uid);
      const claims = userRecord.customClaims || {};
      req.user.role = claims.role || null;
      if(requiredRole && req.user.role !== requiredRole){
        return res.status(403).json({ error: 'Forbidden - insufficient role' });
      }
      next();
    }catch(e){
      console.error('verifyFirebaseToken error', e.message);
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
}

module.exports = verifyFirebaseToken;
