
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Campus Vigil Guard backend running' });
});

// Video analysis endpoint
app.post('/api/analyze-video', upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No video file uploaded' });
    }

    // TODO: Plug in your real anomaly detection model here.
// For now, we generate a slightly random fake response so you can
// see different results for different uploads (or refreshes).

const eventTypes = ['fight', 'smoke', 'fall', 'fire'];
const randomEvents = [];

const numEvents = 1 + Math.floor(Math.random() * 3); // 1 to 3 events
for (let i = 0; i < numEvents; i++) {
  const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
  const seconds = Math.floor(Math.random() * 120); // in first 2 minutes
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  randomEvents.push({
    type,
    timestamp: `${mm}:${ss}`,
    confidence: 60 + Math.floor(Math.random() * 41) // 60 - 100
  });
}

const fakeResponse = {
  events: randomEvents,
  summary: `${randomEvents.length} anomal${randomEvents.length === 1 ? 'y' : 'ies'} detected`,
  fileName: req.file.filename,
  originalName: req.file.originalname,
  filePath: `/uploads/${req.file.filename}`
};

return res.json(fakeResponse);
  } catch (err) {
    console.error('Error analyzing video:', err);
    return res.status(500).json({ error: 'Failed to analyze video' });
  }
});

// Static hosting for uploaded files (optional)
app.use('/uploads', express.static(uploadDir));

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
