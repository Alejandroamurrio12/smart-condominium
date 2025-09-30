export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              🏠 Smart Condominium
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="btn-primary">
              Iniciar Sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}