const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Storage config
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    if (ext !== '.pdf') {
      return cb(new Error('Only PDFs are allowed'));
    }
    cb(null, true);
  }
});

// Route to handle resume upload
router.post('/upload', upload.single('resume'), (req, res) => {
  const { name, department } = req.body;
  const resumePath = req.file?.path;

  if (!resumePath) {
    return res.status(400).json({ error: 'Resume upload failed' });
  }

  res.json({
    message: 'Resume uploaded successfully',
    name,
    department,
    file: resumePath
  });
});

module.exports = router;

