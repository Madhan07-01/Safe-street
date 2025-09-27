import { useEffect, useState } from 'react'
import { getContacts, sendSOS } from '../lib/api'

export default function Emergency() {
  const [contacts, setContacts] = useState([])
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    getContacts().then(setContacts).catch(()=>setContacts([]))
  }, [])

  const quickSOS = async () => {
    setSending(true); setStatus('')
    const coords = await new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(null)
      navigator.geolocation.getCurrentPosition(
        (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
        () => resolve(null)
      )
    })
    try {
      const res = await sendSOS({ coords, message: 'Quick SOS' })
      setStatus(`Alert sent at ${new Date(res.at).toLocaleTimeString()}`)
    } catch {
      setStatus('Failed to send SOS')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Emergency Center</h1>

      <div className="bg-white rounded-card p-6 card-shadow">
        <h2 className="text-lg font-semibold text-brand-red mb-4">Emergency SOS</h2>
        <div className="flex flex-col items-center gap-4">
          <button disabled className="h-28 w-28 rounded-full bg-brand-red text-white text-2xl">SOS</button>
          <p className="text-gray-600 text-sm text-center">Press to send emergency alert to all your contacts with your current location.</p>
          <div className="flex gap-3 w-full">
            <button className="btn w-1/2" disabled>Add Message</button>
            <button onClick={quickSOS} disabled={sending} className="btn btn-warning w-1/2">{sending ? 'Sending...' : 'Quick SOS'}</button>
          </div>
          {status && <p className="text-sm text-green-700">{status}</p>}
        </div>
      </div>

      <div className="bg-white rounded-card p-6 card-shadow">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Voice-Activated Panic AI</h2>
          <span className="text-sm text-gray-500">Inactive</span>
        </div>
        <p className="text-gray-600 text-sm mt-4">Voice monitoring is disabled.</p>
        <div className="flex gap-2 mt-3 text-xs">
          {['HELP','EMERGENCY','DANGER','POLICE'].map(k => (
            <span key={k} className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">{k}</span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-card p-6 card-shadow">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Emergency Contacts ({contacts.length})</h2>
          <button className="btn btn-success">+ Add Contact</button>
        </div>
        <ul className="divide-y">
          {contacts.map((c)=>(
            <li key={c.id} className="py-3 flex items-center justify-between">
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-gray-500">{c.phone} · {c.email}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs">★</button>
                <button className="px-2 py-1 rounded bg-red-100 text-red-800 text-xs">🗑</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
