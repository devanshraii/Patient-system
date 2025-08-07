import { useEffect, useState } from 'react';
import {
  Box, Typography, Table, TableHead, TableRow, TableCell,
  TableBody, IconButton, Tooltip, CircularProgress, Chip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';

export default function DocumentsList({ documents, onRefresh, onDownload, onDelete, loading }) {
  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}><CircularProgress /></Box>
  }
  if (!documents.length) {
    return <Typography color="text.secondary" sx={{ my: 3, textAlign: 'center' }}>No documents uploaded yet</Typography>
  }
  return (
    <Box sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: '#f2f2f2' }}>
            <TableCell>Filename</TableCell>
            <TableCell>Size</TableCell>
            <TableCell>Uploaded At</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {documents.map(doc => (
            <TableRow key={doc.id} hover>
              <TableCell>
                <Chip label={doc.filename} color="default" variant="outlined" sx={{ fontSize: 15, maxWidth: 320, overflow: 'hidden' }} />
              </TableCell>
              <TableCell>{(doc.filesize / (1024 * 1024)).toFixed(2)} MB</TableCell>
              <TableCell>{new Date(doc.created_at).toLocaleString()}</TableCell>
              <TableCell align="right">
                <Tooltip title="Download">
                  <IconButton onClick={() => onDownload(doc.id)}>
                    <DownloadIcon color="primary" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton onClick={() => onDelete(doc.id)}>
                    <DeleteIcon color="error" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
