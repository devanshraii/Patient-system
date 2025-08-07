const express = require('express');
const multer = require('multer');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 4000;

// check
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const db = new sqlite3.Database('db.sqlite3');

app.use(cors());
app.use('/uploads', express.static(uploadsDir));

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    filepath TEXT NOT NULL,
    filesize INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') return cb(new Error('Only PDFs allowed'), false);
    cb(null, true);
  },
  limits: { fileSize: 10 * 1024 * 1024 }
});

// Upload a file
app.post('/documents/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const { filename, path: filepath, size: filesize } = req.file;
  db.run(
    'INSERT INTO documents (filename, filepath, filesize) VALUES (?, ?, ?)',
    [filename, filepath, filesize],
    function (err) {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.status(201).json({ id: this.lastID, filename, filesize, created_at: new Date().toISOString() });
    }
  );
});

// List all files
app.get('/documents', (req, res) => {
  db.all('SELECT * FROM documents ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(rows);
  });
});

// Download file
app.get('/documents/:id', (req, res) => {
  db.get('SELECT * FROM documents WHERE id=?', [req.params.id], (err, row) => {
    if (err || !row) return res.status(404).json({ message: 'File not found' });
    res.download(row.filepath, row.filename);
  });
});

// Delete file
app.delete('/documents/:id', (req, res) => {
  db.get('SELECT * FROM documents WHERE id=?', [req.params.id], (err, row) => {
    if (err || !row) return res.status(404).json({ message: 'File not found' });
    fs.unlink(row.filepath, (fsErr) => {
      db.run('DELETE FROM documents WHERE id=?', [req.params.id], (dbErr) => {
        if (dbErr || fsErr) return res.status(500).json({ message: 'Delete failed' });
        res.json({ message: 'File deleted' });
      });
    });
  });
});

app.listen(port, () => console.log('Backend running on port', port));
