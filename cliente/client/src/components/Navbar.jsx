import React from 'react';

const Navbar = ({ usuario, onLogout }) => {
  return (
    <nav className="bg-white border-b p-4 flex justify-between items-center shadow-sm">
      {/* Información de Sesión */}
      <div className="flex items-center gap-2 text-gray-600 font-medium">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        Usuario: <span className="text-slate-900 font-bold uppercase">{usuario.nombre}</span>
        <span className="text-gray-300 mx-2">|</span>
        Rol: <span className="text-blue-600 font-bold uppercase">{usuario.rol}</span>
      </div>
      
      <div className="flex items-center gap-6">
        {/* Botón Cerrar Sesión con Estilo Mejorado */}
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-red-500 font-bold hover:text-red-700 transition-colors group"
        >
          <span className="bg-red-50 p-2 rounded-lg group-hover:bg-red-100 transition-all">
            🚪
          </span>
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;