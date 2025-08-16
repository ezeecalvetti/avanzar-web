import React from 'react'

const Comentarios = () => {
  return (
     <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
    
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Comentarios de Nuestros Clientes
      </h1>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl w-full">

        
        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “El servicio fue excelente, la página que me diseñaron superó mis expectativas.”
          </p>
          <h3 className="font-semibold text-gray-800">- Juan Pérez</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “Muy profesionales, me ayudaron a posicionar mi negocio en Google rápidamente.”
          </p>
          <h3 className="font-semibold text-gray-800">- María López</h3>
        </div>

    
        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “El soporte técnico siempre estuvo disponible y resolvió mis dudas al instante.”
          </p>
          <h3 className="font-semibold text-gray-800">- Carlos Gómez</h3>
        </div>

     
        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “Me encanta cómo manejan mis redes sociales, ahora tengo más seguidores e interacción.”
          </p>
          <h3 className="font-semibold text-gray-800">- Ana Fernández</h3>
        </div>

        
        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “Gracias a su asesoría pude organizar mejor mi empresa y aumentar la productividad.”
          </p>
          <h3 className="font-semibold text-gray-800">- Roberto Díaz</h3>
        </div>

       
        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “El diseño web quedó increíble, muy moderno y adaptado a celulares.”
          </p>
          <h3 className="font-semibold text-gray-800">- Sofía Martínez</h3>
        </div>

       
        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “Muy buena atención, siempre atentos a mis necesidades. Recomendados 100%.”
          </p>
          <h3 className="font-semibold text-gray-800">- Martín Castro</h3>
        </div>


        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-600 mb-4">
            “Me ayudaron a crecer online, ahora recibo más consultas de clientes nuevos.”
          </p>
          <h3 className="font-semibold text-gray-800">- Laura González</h3>
        </div>
      </div>
    </div>
  )
}

export default Comentarios