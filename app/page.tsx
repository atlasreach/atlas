export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Atlas Growth HVAC Websites
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Professional, high-converting websites for HVAC contractors
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-gray-700 mb-2">
            <strong>To view a contractor website:</strong>
          </p>
          <p className="text-gray-600 text-sm">
            Visit: <code className="bg-gray-100 px-2 py-1 rounded">/hvac/[slug]</code>
          </p>
          <p className="text-gray-600 text-sm mt-2">
            Example: <code className="bg-gray-100 px-2 py-1 rounded">/hvac/riley-heating-air</code>
          </p>
        </div>
      </div>
    </div>
  )
}
