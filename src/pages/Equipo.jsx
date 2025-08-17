import React from 'react'

const Equipo = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Nuestro Equipo
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <img src="/img/system_16964078.png" alt="Juan Pérez" className="w-32 h-32 rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">Lorena Montenegro</h3>
            <p className="text-gray-500">Directora del Estudio (CPN)</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <img src="/img/team2.jpg" alt="María López" className="w-32 h-32 rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800"> Rocio Mahafud</h3>
            <p className="text-gray-500">Marketing Digital y Redes</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <img src="/img/team3.jpg" alt="Carlos García" className="w-32 h-32 rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">Carolina Moyano </h3>
            <p className="text-gray-500">Diseñadora Gráfica</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <img src="/img/team4.jpg" alt="Ana Torres" className="w-32 h-32 rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">Sergio Martín García </h3>
            <p className="text-gray-500">Programador</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Equipo;


 
