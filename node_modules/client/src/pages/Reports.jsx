import { useEffect, useState } from 'react'
import { getReports } from '../lib/api'

export default function Reports() {
  const [items, setItems] = useState([])

  useEffect(() => {
    getReports()
      .then(setItems)
      .catch(() => setItems([]))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Safety Reports</h1>

      <div className="bg-white rounded-card p-5 card-shadow grid sm:grid-cols-4 gap-4">
        {[
          { title: 'Total Reports', value: items.length },
          { title: 'This Week', value: 2 },
          { title: 'Incidents', value: items.filter(i=>i.type==='incident').length },
          { title: 'Safe Zones', value: items.filter(i=>i.type?.includes('safe')).length },
        ].map((m) => (
          <div key={m.title} className="rounded-lg border p-4">
            <p className="text-sm text-gray-500">{m.title}</p>
            <p className="text-2xl font-bold">{m.value}</p>
          </div>
        ))}
      </div>

      <button className="btn btn-success">+ Report Safety Issue</button>

      <div className="bg-white rounded-card p-5 card-shadow">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-6">
            <button className="font-semibold">Reports List</button>
            <button className="text-gray-500">Safety Map</button>
          </div>
          <select className="border rounded-lg p-2 text-sm">
            <option>All Reports</option>
            <option>Incidents</option>
            <option>Safe Zones</option>
          </select>
        </div>
        <ul className="divide-y">
          {items.map((r)=> (
            <li key={r.id} className="py-3 flex items-start justify-between">
              <div>
                <p className="font-medium">{r.location}</p>
                <p className="text-xs text-gray-500">{new Date(r.time).toLocaleString()}</p>
                <p className="text-sm text-gray-700">{r.description}</p>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded self-start">{r.rating}/5</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
