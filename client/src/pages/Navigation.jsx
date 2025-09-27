import { useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine'
import 'leaflet.heat'

// Basic name to coordinate lookup for demo
const geocode = async (text) => {
  const map = {
    'srm easwari': [12.9345, 80.1848],
    'srm ktr': [12.8230, 80.0459],
  }
  const key = (text || '').toLowerCase().trim()
  if (map[key]) return { lat: map[key][0], lng: map[key][1] }
  // fallback: try navigator geolocation for origin
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve({ lat: 12.9716, lng: 77.5946 })
    )
  })
}

// Ensure default marker icons load correctly in bundlers
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

function Routing({ from, to }) {
  const map = useMap()
  const controlRef = useRef(null)

  useEffect(() => {
    if (!from || !to) return

    if (controlRef.current) {
      map.removeControl(controlRef.current)
    }

    const control = L.Routing.control({
      waypoints: [L.latLng(from.lat, from.lng), L.latLng(to.lat, to.lng)],
      lineOptions: { styles: [{ color: '#2C69D3', weight: 6 }] },
      show: false,
      collapsible: true,
      addWaypoints: false
    }).addTo(map)

    controlRef.current = control
    // fit bounds
    const group = L.featureGroup([
      L.marker([from.lat, from.lng]),
      L.marker([to.lat, to.lng])
    ])
    map.fitBounds(group.getBounds(), { padding: [60, 60] })

    return () => {
      if (controlRef.current) map.removeControl(controlRef.current)
    }
  }, [from, to, map])

  return null
}

function HeatLayer({ points }) {
  const map = useMap()
  const layerRef = useRef(null)

  useEffect(() => {
    if (!points?.length) return
    if (layerRef.current) map.removeLayer(layerRef.current)
    const heat = (window.L || L).heatLayer(points, { radius: 25, blur: 15, maxZoom: 17, minOpacity: 0.2 })
    heat.addTo(map)
    layerRef.current = heat
    return () => { if (layerRef.current) map.removeLayer(layerRef.current) }
  }, [points, map])
  return null
}

export default function Navigation() {
  const [fromText, setFromText] = useState('srm easwari')
  const [toText, setToText] = useState('srm ktr')
  const [from, setFrom] = useState(null)
  const [to, setTo] = useState(null)

  const heatPoints = useMemo(() => [
    [12.90, 80.10, 0.8],
    [12.91, 80.11, 0.6],
    [12.93, 80.18, 1.0],
    [12.85, 80.04, 0.7]
  ], [])

  const startNavigation = async () => {
    const f = await geocode(fromText)
    const t = await geocode(toText)
    setFrom(f); setTo(t)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-card p-5 card-shadow">
        <h2 className="text-xl font-semibold mb-4">Plan Your Route</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <input value={fromText} onChange={e=>setFromText(e.target.value)} placeholder="From" className="rounded-lg border p-2" />
          <input value={toText} onChange={e=>setToText(e.target.value)} placeholder="To" className="rounded-lg border p-2" />
        </div>
        <button onClick={startNavigation} className="btn btn-primary w-full mt-4">Find Safe Routes ➜</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-card p-5 card-shadow">
          <h3 className="text-lg font-semibold text-brand-red flex items-center gap-2">⚡ Fastest Route</h3>
          <p className="text-sm text-gray-600">12 mins · 2.1 km</p>
          <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-red-100 text-red-700">65% Safe</span>
          <div className="mt-3 rounded-lg bg-yellow-50 p-3 text-sm">
            <p className="font-medium">Safety Warnings</p>
            <ul className="list-disc ml-5 text-yellow-900">
              <li>Poorly lit area</li>
              <li>High crime zone</li>
            </ul>
          </div>
        </div>
        <div className="bg-white rounded-card p-5 card-shadow">
          <h3 className="text-lg font-semibold text-brand-green flex items-center gap-2">🛡️ Safest Route</h3>
          <p className="text-sm text-gray-600">16 mins · 2.8 km</p>
          <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-green-100 text-green-700">92% Safe</span>
          <div className="mt-3 text-green-700 flex items-center gap-2">
            <span>✔</span> <span>No safety concerns detected</span>
          </div>
        </div>
      </div>

      <button onClick={startNavigation} className="fixed bottom-6 left-1/2 -translate-x-1/2 btn btn-success">Start Navigation</button>

      <div className="bg-white rounded-card p-2 card-shadow overflow-hidden">
        <MapContainer center={[12.9345, 80.1848]} zoom={12} style={{ height: 450, width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <HeatLayer points={heatPoints} />
          {from && <Marker position={[from.lat, from.lng]}><Popup>Origin</Popup></Marker>}
          {to && <Marker position={[to.lat, to.lng]}><Popup>Destination</Popup></Marker>}
          {from && to && <Routing from={from} to={to} />}
        </MapContainer>
      </div>
    </div>
  )
}
