import { useEffect, useState } from 'react';
import { Container, Snackbar, Alert, Typography, Paper } from '@mui/material';
import FileUpload from './components/FileUpload';
import DocumentsList from './components/DocumentsList';
import { uploadDocument, listDocuments, downloadDocument, deleteDocument } from './api';

export default function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, msg: '', severity: 'success' });

  const refresh = () => {
    setLoading(true);
    listDocuments()
      .then(res => setDocuments(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { refresh(); }, []);

  const handleUpload = async (file) => {
    await uploadDocument(file);
    setSnackbar({ open: true, msg: 'Uploaded successfully!', severity: 'success' });
    refresh();
  };

  const handleDownload = async (id) => {
    try {
      const res = await downloadDocument(id);
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'document.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setSnackbar({ open: true, msg: 'Download failed', severity: 'error' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDocument(id);
      setSnackbar({ open: true, msg: 'Deleted successfully', severity: 'success' });
      refresh();
    } catch {
      setSnackbar({ open: true, msg: 'Delete failed', severity: 'error' });
    }
  };

  return (
    <Container maxWidth="md" sx={{ pt: 7 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 4 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1565c0' }}>
          Patient Document Portal
        </Typography>
        <FileUpload onUpload={handleUpload} />
        <DocumentsList
          documents={documents}
          loading={loading}
          onRefresh={refresh}
          onDownload={handleDownload}
          onDelete={handleDelete}
        />
      </Paper>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3200}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.msg}
        </Alert>
      </Snackbar>
    </Container>
  );
}
