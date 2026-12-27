import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '';

const apiClient = axios.create({
  baseURL,
  // The API's upstream AI request may take up to 25 seconds. Leave enough
  // time for the server to return a useful timeout/provider error response.
  timeout: 35000,
  headers: {
    Accept: 'application/json',
  },
});

export async function submitContactInquiry(formData) {
  const response = await apiClient.post('/api/contact', formData);
  return response.data;
}

export async function askPortfolioChat(messages) {
  const response = await apiClient.post('/api/chat', { messages });
  return response.data;
}
