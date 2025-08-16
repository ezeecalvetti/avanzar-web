import React from 'react'

const Servicios = () => {
  return (
 
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
  
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Nuestros Servicios</h1>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl w-full">
 
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Diseño Web"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Diseño Web</h2>
          <p className="text-gray-600">
            Creamos páginas web modernas, rápidas y adaptadas a tus necesidades.
          </p>
        </div>


        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
            alt="Marketing Digital"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Marketing Digital</h2>
          <p className="text-gray-600">
            Estrategias efectivas para aumentar tu presencia online y atraer clientes.
          </p>
        </div>

     
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1041/1041916.png"
            alt="Soporte Técnico"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Soporte Técnico</h2>
          <p className="text-gray-600">
            Brindamos asistencia rápida y confiable para que tu negocio nunca se detenga.
          </p>
        </div>

     
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2920/2920244.png"
            alt="Consultoría"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Consultoría</h2>
          <p className="text-gray-600">
            Te asesoramos para optimizar procesos y mejorar la productividad.
          </p>
        </div>

      
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
            alt="Redes Sociales"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Gestión de Redes</h2>
          <p className="text-gray-600">
            Administramos tus perfiles sociales para mejorar tu visibilidad.
          </p>
        </div>

       
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2721/2721290.png"
            alt="SEO"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Optimización SEO</h2>
          <p className="text-gray-600">
            Posicionamos tu sitio en buscadores para atraer más clientes.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Servicios;