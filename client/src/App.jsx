import { NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Navigation from './pages/Navigation'
import Emergency from './pages/Emergency'
import Reports from './pages/Reports'
import Profile from './pages/Profile'

function NavBar() {
  const linkClass = ({ isActive }) => `px-4 py-2 rounded-full hover:bg-white/60 ${isActive ? 'bg-white text-brand-text' : 'text-white'}`
  return (
    <header className="sticky top-0 z-40 w-full bg-brand-green/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2 text-white font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-green font-bold">✔</span>
            <span>Safe Streets</span>
            <span className="opacity-75">Guardian Ecosystem</span>
          </div>
          <nav className="flex items-center gap-2">
            <NavLink to="/" className={linkClass}>Dashboard</NavLink>
            <NavLink to="/navigation" className={linkClass}>Navigation</NavLink>
            <NavLink to="/emergency" className={linkClass}>Emergency</NavLink>
            <NavLink to="/reports" className={linkClass}>Safety Reports</NavLink>
            <NavLink to="/profile" className={linkClass}>Profile</NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/navigation" element={<Navigation />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  )
}
