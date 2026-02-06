const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

const database = {
  applications: [],
  signatures: {}
};

const ADMIN_PASSWORD = '0000';

app.post('/api/login', (req, res) => {
  const { password } = req.body;
  
  if (password === ADMIN_PASSWORD) {
    const token = uuidv4();
    res.json({ success: true, token });
  } else {
    res.json({ success: false, error: 'Invalid password' });
  }
});

app.post('/api/submit-application', upload.fields([
  { name: 'idCard', maxCount: 1 },
  { name: 'passport', maxCount: 1 },
  { name: 'addressProof', maxCount: 1 },
  { name: 'assetProof', maxCount: 1 },
  { name: 'bankInfo', maxCount: 1 }
]), (req, res) => {
  try {
    const applicationId = uuidv4();
    const application = {
      id: applicationId,
      createdAt: new Date().toISOString(),
      status: 'pending',
      personalInfo: JSON.parse(req.body.personalInfo),
      files: {
        idCard: req.files['idCard'] ? req.files['idCard'][0].filename : null,
        passport: req.files['passport'] ? req.files['passport'][0].filename : null,
        addressProof: req.files['addressProof'] ? req.files['addressProof'][0].filename : null,
        assetProof: req.files['assetProof'] ? req.files['assetProof'][0].filename : null,
        bankInfo: req.files['bankInfo'] ? req.files['bankInfo'][0].filename : null
      }
    };

    database.applications.push(application);
    database.signatures[applicationId] = {
      clientSignature: null,
      companySignature: null,
      clientSignedAt: null,
      companySignedAt: null
    };

    res.json({ success: true, applicationId });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/applications', (req, res) => {
  res.json(database.applications);
});

app.get('/api/application/:id', (req, res) => {
  const application = database.applications.find(app => app.id === req.params.id);
  if (application) {
    res.json(application);
  } else {
    res.status(404).json({ error: 'Application not found' });
  }
});

app.post('/api/sign/:id', (req, res) => {
  const { id } = req.params;
  const { type, signatureData } = req.body;

  if (!database.signatures[id]) {
    return res.status(404).json({ error: 'Application not found' });
  }

  if (type === 'client') {
    database.signatures[id].clientSignature = signatureData;
    database.signatures[id].clientSignedAt = new Date().toISOString();
  } else if (type === 'company') {
    database.signatures[id].companySignature = signatureData;
    database.signatures[id].companySignedAt = new Date().toISOString();
  }

  res.json({ success: true });
});

app.get('/api/signature/:id', (req, res) => {
  const signature = database.signatures[req.params.id];
  if (signature) {
    res.json(signature);
  } else {
    res.status(404).json({ error: 'Signature not found' });
  }
});

app.put('/api/application/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const application = database.applications.find(app => app.id === id);
  if (application) {
    application.status = status;
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Application not found' });
  }
});

app.get('/api/files/:filename', (req, res) => {
  const { filename } = req.params;
  const filePath = path.join(__dirname, 'uploads', filename);
  
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).json({ error: 'File not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});