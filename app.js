const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const app = express();
app.use(express.static(__dirname));


/* Cloudinary config */
cloudinary.config({
  cloud_name: 'YOUR_CLOUD_NAME',
  api_key: 'YOUR_API_KEY',
  api_secret: 'YOUR_API_SECRET'
});

/* Multer + Cloudinary storage */
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'uploads'
  }
});

const upload = multer({ storage });

/* Upload route */
app.post('/upload', upload.single('image'), (req, res) => {
  res.send(`
    <h3>Upload Success ✅</h3>
    <img src="${req.file.path}" width="300"/>
    <p>Image URL:</p>
    <a href="${req.file.path}" target="_blank">${req.file.path}</a>
  `);
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
