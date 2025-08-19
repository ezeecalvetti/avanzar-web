import React from 'react'

const Comentarios = () => {
  return (
     <div className="min-h-screen bg-white flex flex-col items-center p-8">
     <h1 className="text-3xl font-bold text-teal-800 mb-8">
        Testi<span className="text-rose-600">monios</span>
      </h1>
      <h1 className="text-3xl font-bold text-black mb-8">
         
          <span className="underline decoration-teal-800">¿Que dicen</span>{" "}
  <span className="underline decoration-rose-600">nuestros ususarios?</span>
      </h1>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl w-full">

        
        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “El servicio fue excelente, la página que me diseñaron superó mis expectativas.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Juan Pérez</span></h3>
        </div>

        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “Muy profesionales, me ayudaron a posicionar mi negocio en Google rápidamente.”
          </p>
          <h3 className="font-semibold text-teal-800">-  <span className="text-rose-600">María Lopez</span></h3>
        </div>

    
        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “El soporte técnico siempre estuvo disponible y resolvió mis dudas al instante.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Carlos Gómez</span></h3>
        </div>

     
        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “Me encanta cómo manejan mis redes sociales, ahora tengo más seguidores e interacción.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Ana Fernández</span></h3>
        </div>

        
        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “Gracias a su asesoría pude organizar mejor mi empresa y aumentar la productividad.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Roberto Díaz</span></h3>
        </div>

       
        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “El diseño web quedó increíble, muy moderno y adaptado a celulares.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Sofía Martínez</span></h3>
        </div>

       
        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “Muy buena atención, siempre atentos a mis necesidades. Recomendados 100%.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Martín Castro</span></h3>
        </div>


        <div className="bg-zinc-900 rounded-2xl shadow-md p-6">
          <p className="text-white mb-4">
            “Me ayudaron a crecer online, ahora recibo más consultas de clientes nuevos.”
          </p>
          <h3 className="font-semibold text-teal-800">- <span className="text-rose-600">Laura González</span></h3>
        </div>
      </div>
    </div>
  )
}

export default Comentarios;