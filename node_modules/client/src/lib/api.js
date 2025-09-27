import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' }
})

export const getReports = () => api.get('/api/reports').then(r => r.data)
export const getContacts = () => api.get('/api/contacts').then(r => r.data)
export const sendSOS = (payload) => api.post('/api/sos', payload).then(r => r.data)

export default api
