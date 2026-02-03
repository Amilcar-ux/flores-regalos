import './index.css'

function App() {
  const redes = [
    { nombre: 'Instagram', url: 'https://instagram.com/tu-cuenta', color: 'from-pink-500 to-orange-400' },
    { nombre: 'Facebook', url: 'https://facebook.com/tu-pagina', color: 'from-blue-600 to-blue-700' },
    { nombre: 'WhatsApp', url: 'https://wa.me/51919191919', color: 'from-green-500 to-green-600' } // CAMBIA TU NÚMERO
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 p-4 md:p-8">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
          🌸 Dulce Coquete 🌸
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Detalles especiales para tus momentos inolvidables. ¡Envíos en Lima!
        </p>
      </header>

      {/* Galería */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
        <div className="group">
          <img src="https://images.unsplash.com/photo-1558618047-3c8c76bd8e0f?w=400&h=400&fit=crop&crop=entropy&auto=format" 
               alt="Arreglo rosas" 
               className="w-full h-80 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-all duration-300"/>
          <p className="mt-3 font-semibold text-center text-lg">Rosas Eternas</p>
        </div>
        <div>
          <img src="https://images.unsplash.com/photo-1587014611670-fc7ce2f72522?w=400&h=400&fit=crop" 
               alt="Peluche oso" 
               className="w-full h-80 object-cover rounded-2xl shadow-2xl"/>
          <p className="mt-3 font-semibold text-center text-lg">Oso XXL</p>
        </div>
        <div>
          <img src="https://images.unsplash.com/photo-1608071262923-7956200de3b3?w=400&h=400&fit=crop" 
               alt="Caja regalo" 
               className="w-full h-80 object-cover rounded-2xl shadow-2xl"/>
          <p className="mt-3 font-semibold text-center text-lg">Caja Sorpresa</p>
        </div>
      </section>

      {/* Botones Redes */}
      <section className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
        {redes.map((red) => (
          <a key={red.nombre} 
             href={red.url} 
             target="_blank" 
             rel="noopener noreferrer"
             className={`group bg-gradient-to-r ${red.color} text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex items-center gap-3`}>
            <span className="text-2xl group-hover:scale-110 transition-transform">📱</span>
            {red.nombre}
          </a>
        ))}
      </section>

      {/* Footer */}
      <footer className="mt-20 text-center text-gray-600 text-sm">
        <p>📍 Huaral, Perú | Envíos 24h | Pedidos: WhatsApp</p>
      </footer>
    </div>
  )
}

export default App
