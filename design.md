# Patient Document Portal - Design Document

---

## 1. Tech Stack Choices

**Q1: Frontend Framework**

- **React** with Vite.  
- Reasons: Popular, component-driven architecture, great community support.  
Vite offers fast bundling and enjoyable dev experience.

**Q2: Backend Framework**

- **Express.js** (Node.js).  
- Reasons: Lightweight, minimalistic HTTP framework with extensive middleware ecosystem. Easy to set up REST APIs rapidly.

**Q3: Database**

- **SQLite3**.  
- Reasons: Serverless, file-based DB, ideal for local setups and small-scale apps. No extra configuration needed.

**Q4: If you were to support 1,000 users, what changes would you consider?**

- Switch from SQLite to a scalable DB like PostgreSQL or MySQL.  
- Implement authentication, user accounts, and access control.  
- Store files in cloud object storage (e.g., AWS S3) instead of local filesystem.  
- Use load balancers and horizontally scale backend API servers.  
- Add caching and pagination/lazy loading on frontend to handle large document sets.

---

## 2. Architecture Overview

- **Frontend (React app)**  
  - UI to upload, list, download, and delete documents.

- **Backend (Express server)**  
  - REST API endpoints providing file upload, download, list, and delete functionality.  
  - Uses Multer middleware to handle file uploads and saves files to local `uploads/` folder.  
  - Records document metadata in SQLite database.

- **Database (SQLite)**  
  - Stores documents metadata: unique id, filename, file path, file size, timestamp.

- **File Storage**  
  - Local folder `uploads/` used to store PDF files securely.

**Data Flows**

- **Upload Flow:** Frontend uploads PDF → Backend stores file and saves metadata → Responds with document info → Frontend refreshes list.

- **Download Flow:** Frontend requests document by ID → Backend reads file from disk and streams it → Browser downloads file.

---

## 3. API Specification

| Endpoint                  | Method | Request                         | Response                       | Description                  |
|---------------------------|--------|--------------------------------|--------------------------------|------------------------------|
| `/documents/upload`       | POST   | `multipart/form-data` with PDF | `{ id, filename, filesize, created_at }` | Upload a PDF file            |
| `/documents`              | GET    | None                           | Array of document metadata      | List all uploaded documents  |
| `/documents/:id`          | GET    | Document ID in URL             | PDF file                       | Download document file       |
| `/documents/:id`          | DELETE | Document ID in URL             | `{ message: "File deleted" }`  | Delete specified document    |

---

## 4. Data Flow Description

**File Upload**

1. User selects a PDF on the frontend.  
2. Frontend validates file size and format.  
3. Sends upload request to backend `/documents/upload` API.  
4. Backend verifies file is PDF and within size limits.  
5. Multer saves file with unique name to `uploads/`.  
6. Metadata recorded in SQLite (`documents` table).  
7. Backend returns success with document id and info.  
8. Frontend refreshes document list to reflect newly uploaded file.

**File Download**

1. User clicks Download on a document in the frontend.  
2. Frontend calls backend `/documents/:id` endpoint.  
3. Backend looks up `filepath` in database.  
4. Sends back the PDF file stream.  
5. Frontend triggers browser download dialog.

---

## 5. Assumptions

- Single user environment, no authentication needed.  
- PDF files only, max size 10 MB to reduce abuse and ensure fast uploads.  
- Local filesystem is used for simplicity, no cloud storage integration.  
- SQLite sufficient for storing metadata due to single-user and low concurrency.  
- Basic error handling with user feedback implemented for UX.  
- No file versioning or advanced search features included.

---
