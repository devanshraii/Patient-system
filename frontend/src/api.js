import axios from 'axios';

export const API_ROOT = 'http://localhost:4000';

export const uploadDocument = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axios.post(`${API_ROOT}/documents/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const listDocuments = () =>
  axios.get(`${API_ROOT}/documents`);

export const downloadDocument = (id) =>
  axios.get(`${API_ROOT}/documents/${id}`, { responseType: 'blob' });

export const deleteDocument = (id) =>
  axios.delete(`${API_ROOT}/documents/${id}`);
