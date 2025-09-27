import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// Mock data
const reports = [
  { id: 1, location: 'srm easwari', rating: 3, type: 'safe zone', time: '2025-09-20T06:09:00Z', description: 'police presence' },
  { id: 2, location: 'oak street', rating: 3, type: 'police presence', time: '2025-09-20T05:51:00Z', description: 'Street has police security' },
]

const contacts = [
  { id: 1, name: 'Sarah Johnson', phone: '+1 555 0123', email: 'sarah@example.com', relation: 'Primary' },
]

app.get('/api/reports', (_, res) => res.json(reports))
app.get('/api/contacts', (_, res) => res.json(contacts))
app.post('/api/sos', (req, res) => {
  console.log('SOS received', req.body)
  res.json({ ok: true, at: new Date().toISOString() })
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`API listening on http://localhost:${port}`))
