const cloudinary = require('cloudinary').v2;
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

function uploadBuffer(buffer, folder='sds_portal') {
  return new Promise((resolve, reject)=>{
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result)=>{
      if(error) return reject(error);
      resolve(result);
    });
    stream.end(buffer);
  });
}

module.exports = { cloudinary, uploadBuffer };
