import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-black shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">


          <div className="flex items-center">
            <a href="#inicio" className="flex items-center">
  <img 
    src="/img/ChatGPT Image 18 ago 2025, 08_16_01 p.m..png" 
    alt="Logo" 
    className="h-16 w-28 mr-2" 
  />
</a>


            <div className="hidden md:flex ml-20 space-x-6">
              <a href="#equipo" className="flex items-center text-white hover:text-blue-500">
                <img src="\img\group_727373.png" alt="" className="h-6 w-6 mr-1" />Equipo
              </a>

              <a href="#servicios" className="flex items-center text-white hover:text-blue-500">
                <img src="\img\system_16964078.png" alt="" className="h-6 w-6 mr-1" />Servicios
              </a>

              <a href="#comentarios" className="flex items-center text-white hover:text-blue-500">
                <img src="\img\boys_1706005.png" alt="" className="h-6 w-6 mr-1" />Comentarios
              </a>

              <a href="#contacto" className="flex items-center text-white hover:text-white">
                <img src="\img\contact-book_12305253.png" alt="" className="h-6 w-6 mr-1" />Contacto
              </a>
            </div>
          </div>


          <div className="md:hidden flex items-center">

            <input type="checkbox" id="menu-toggle" className="hidden peer" />
            <label
              htmlFor="menu-toggle"
              className="cursor-pointer text-gray-800 hover:text-blue-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>


            <div className="absolute top-16 left-0 w-full bg-white shadow-md hidden peer-checked:flex flex-col space-y-2 px-4 py-3">
              <a href="#inicio" className="text-gray-600 flex items-center hover:text-blue-500 py-2 border-b border-gray-200"> <img src="\img\group_727373.png" alt="" className="h-6 w-6 mr-1" />Inicio</a>
              <a href="#equipo" className="text-gray-600 flex items-center hover:text-blue-500 py-2 border-b border-gray-200"> <img src="\img\system_16964078.png" alt="" className="h-6 w-6 mr-1" />Equipo</a>
              <a href="#servicios" className="text-gray-600 flex items-center hover:text-blue-500 py-2 border-b border-gray-200"><img src="\img\system_16964078.png" alt="" className="h-6 w-6 mr-1" />Servicios</a>
              <a href="#comentarios" className="text-gray-600 flex items-center  hover:text-blue-500 py-2 border-b border-gray-200"><img src="\img\boys_1706005.png" alt="" className="h-6 w-6 mr-1" />Comentarios</a>
              <a href="#contacto" className="text-gray-600 flex items-center  hover:text-blue-500 py-2"><img src="\img\contact-book_12305253.png" alt="" className="h-6 w-6 mr-1" />Contacto</a>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
