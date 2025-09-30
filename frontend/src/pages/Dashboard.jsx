export default function Dashboard() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Residentes</h3>
          <p className="text-gray-600">Gestión de residentes y viviendas</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Pagos</h3>
          <p className="text-gray-600">Control de expensas y pagos</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Seguridad</h3>
          <p className="text-gray-600">Accesos y monitoreo</p>
        </div>
      </div>
    </div>
  )
}