import { useState } from 'react';
import { Box, Button, Typography, LinearProgress } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function FileUpload({ onUpload }) {
  const [file, setFile] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  const handleFileChange = (e) => {
    setError('');
    const selected = e.target.files[0];
    if (!selected) return;
    if (selected.type !== 'application/pdf') {
      setError('Only PDF files allowed');
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setError('File must be under 10 MB');
      return;
    }
    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      await onUpload(file);
      setFile(null);
    } catch {
      setError('Failed to upload');
    }
    setLoading(false);
  };

  return (
    <Box sx={{ p: 2, mb: 3, border: '1px dashed #aaa', borderRadius: 3, backgroundColor: '#fafafa' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          variant="contained"
          component="label"
          startIcon={<CloudUploadIcon />}
          color="primary"
        >
          Choose PDF
          <input hidden type="file" accept="application/pdf" onChange={handleFileChange} />
        </Button>
        <Typography color="text.secondary">
          {file ? file.name : 'No file chosen'}
        </Typography>
        <Button
          onClick={handleUpload}
          disabled={!file || loading}
          variant="outlined"
        >
          Upload
        </Button>
      </Box>
      {loading && <LinearProgress sx={{ mt: 1 }} />}
      {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
    </Box>
  );
}
