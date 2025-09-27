export default function Dashboard() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold">Stay Safe, Stay Connected</h1>
        <p className="text-gray-600 mt-2">Your personal safety guardian providing smart navigation, emergency alerts, and community-driven safety insights.</p>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Plan Safe Route', color: 'brand-blue', desc: 'Get the safest path to your destination', to: '/navigation', icon: '➡️' },
          { title: 'Send SOS Alert', color: 'brand-red', desc: 'Emergency alert to all contacts', to: '/emergency', icon: '🆘' },
          { title: 'Report Safety Issue', color: 'brand-green', desc: 'Help keep the community safe', to: '/reports', icon: '🛡️' },
          { title: 'Manage Contacts', color: 'purple-500', desc: 'Update emergency contacts', to: '/emergency', icon: '👥' }
        ].map((c) => (
          <a key={c.title} href={c.to} className="bg-white rounded-card p-5 card-shadow hover:shadow-md transition">
            <div className={`h-10 w-10 rounded-lg flex items-center justify-center text-white bg-${c.color}`}>{c.icon}</div>
            <h3 className="mt-3 font-semibold">{c.title}</h3>
            <p className="text-sm text-gray-600">{c.desc}</p>
          </a>
        ))}
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Safety Alerts', value: '5', sub: '1 active', color: 'brand-blue' },
          { title: 'Emergency Contacts', value: '7', sub: 'Ready', color: 'purple-500' },
          { title: 'Safety Reports', value: '5', sub: 'Community data', color: 'brand-green' },
          { title: 'Safety Score', value: '95%', sub: 'Excellent', color: 'brand-green' }
        ].map((m) => (
          <div key={m.title} className="bg-white rounded-card p-5 card-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{m.title}</p>
                <p className="text-2xl font-bold">{m.value}</p>
                <p className="text-xs text-gray-500">{m.sub}</p>
              </div>
              <div className={`h-10 w-10 rounded-full bg-${m.color}/10`} />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
