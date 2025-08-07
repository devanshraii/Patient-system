<img width="1920" height="1080" alt="Screenshot (421)" src="https://github.com/user-attachments/assets/5aa8a05d-a579-4082-b0cc-307c7d31310d" />
# Patient Document Portal

A modern full-stack web application allowing users to upload, view, download, and delete PDF medical documents. This project demonstrates a clean design, a production-style backend API, and a beautiful responsive frontend UI.

## Features

- Upload PDF documents (max 10 MB)
- List all uploaded documents with file size and upload timestamp displayed
- Download any uploaded document
- Delete unwanted documents
- Responsive and interactive UI with Material UI
- Backend APIs implemented using Express.js with SQLite for metadata storage
- Local filesystem-based file storage in `uploads/`

## Tech Stack

- Frontend: React, Vite, Material UI (MUI)
- Backend: Node.js, Express.js
- Database: SQLite3
- File Uploads: Multer middleware (only PDF)
- CORS enabled for frontend-backend communication

## Project Structure

```
patient-portal/
│
├── backend/
│   ├── uploads/            # Stored PDF files
│   ├── db.sqlite3          # SQLite database (auto-generated)
│   ├── index.js            # Backend Express app
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/     # React UI components
│   │   ├── App.jsx         
│   │   ├── api.js          # Axios API handlers
│   ├── package.json
│   ├── vite.config.js
│
├── design.md               # Design document (this file)
├── README.md               # This README
```

## Getting Started (Local Setup)

### Backend

1. Navigate to backend folder:

   ```
   cd backend
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start backend server on `http://localhost:4000`:

   ```
   node index.js
   ```

### Frontend

1. Navigate to frontend folder:

   ```
   cd frontend
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start frontend development server:

   ```
   npm run dev
   ```

4. Access UI at `http://localhost:5173` (or as displayed by Vite).

## API Endpoints

| Endpoint                  | HTTP Method | Description                   |
|---------------------------|-------------|-------------------------------|
| `/documents/upload`       | POST        | Upload a PDF file              |
| `/documents`              | GET         | List all uploaded documents    |
| `/documents/:id`          | GET         | Download a document by ID      |
| `/documents/:id`          | DELETE      | Delete a document by ID        |

### API Usage Notes

- File uploads must be in PDF format with size less than 10 MB.
- Download endpoint returns the PDF file directly.
- All metadata (filename, size, upload date) stored in SQLite.
- Files stored locally in `backend/uploads` folder.

## Assumptions

- Single user system (no authentication).
- Files limited to PDFs only.
- Max file size: 10 MB.
- Local filesystem and SQLite used for simplicity and development ease.
- App runs locally on default ports (frontend: 5173, backend: 4000).

## Troubleshooting

- Ensure Node.js v16+ installed.
- Backend and frontend ports must not be blocked.
- If database file or upload directory missing, they auto-create on server start.
- Check console for errors if uploads or downloads fail.

---
