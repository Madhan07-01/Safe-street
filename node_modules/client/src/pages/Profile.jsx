export default function Profile() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-center">Safety Profile</h1>
      <p className="text-center text-gray-600">Manage your safety settings and emergency information</p>

      <div className="bg-green-50 rounded-card p-6 card-shadow">
        <h2 className="text-lg font-semibold mb-2">User Information</h2>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-green-200 grid place-items-center font-semibold">J</div>
          <div>
            <p className="font-semibold">JEBA JOSHUA</p>
            <p className="text-sm text-gray-600">jebajoshua2006@gmail.com</p>
            <span className="inline-block mt-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">admin</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-card p-6 card-shadow">
        <h2 className="text-lg font-semibold mb-4">Emergency Information</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="text-sm">Emergency Contact Phone
            <input className="mt-1 w-full border rounded-lg p-2" defaultValue="9150013960" />
          </label>
          <label className="text-sm">Preferred Hospital
            <input className="mt-1 w-full border rounded-lg p-2" defaultValue="srm prime hospital" />
          </label>
          <label className="text-sm md:col-span-2">Medical Conditions
            <input className="mt-1 w-full border rounded-lg p-2" defaultValue="none" />
          </label>
        </div>
      </div>
    </div>
  )
}
