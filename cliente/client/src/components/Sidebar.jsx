import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ usuario, setSeccionActual }) => { 
  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col min-h-screen sticky top-0 shadow-xl">
      
      {/* Logo: Ahora es un Link al Panel de Alumnos */}
      <Link 
        to="/" 
        onClick={() => setSeccionActual('alumnos')}
        className="p-6 border-b border-slate-800 flex flex-col items-center hover:bg-slate-800/50 transition-colors"
      >
        <img 
          src="/OIP.jpg" 
          alt="Logo Escuela" 
          className="w-16 h-16 mb-2 object-contain" 
        />
        <h2 className="text-xl font-bold text-blue-400 text-center">Haydée Santamaría</h2>
        <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Gestión Escolar</p>
      </Link>
      
      {/* Navegación Principal */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-500 ml-2 mb-2 uppercase">Menú Principal</p>
        
        <Link 
          to="/" 
          onClick={() => setSeccionActual('alumnos')}
          className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
        >
          <span className="text-lg">👥</span> 
          Panel de Alumnos
        </Link>
        
        <Link 
          to="/talleres" 
          onClick={() => setSeccionActual('talleres')}
          className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
        >
          <span className="text-xl">🛠️</span>
          <span className="font-medium">Talleres Metodológicos</span>
        </Link>

        {/* --- NUEVO LINK: INSTRUMENTO IDEA --- */}
        <Link 
          to="/instrumento-idea" 
          onClick={() => setSeccionActual('instrumento-idea')}
          className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
        >
          <span className="text-xl">📊</span>
          <span className="font-medium">Instrumento IDEA (PEI)</span>
        </Link>

        <Link 
          to="/escuela-familiar" 
          onClick={() => setSeccionActual('escuela-familiar')}
          className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
        >
          <span className="text-xl">👨‍👩‍👧‍👦</span>
          <span className="font-medium">Escuela Familiar</span>
        </Link>

        <Link 
          to="/cad" 
          className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-red-900/30 hover:text-red-400 transition-all"
        >
          <span className="text-xl">🩺</span>
          <span className="font-medium">Comisión CAD</span>
        </Link>

        {/* --- SECCIONES SOLO PARA ADMINISTRADORES --- */}
        {usuario?.rol === 'admin' && (
          <>
            <p className="text-[10px] font-semibold text-slate-500 ml-2 mt-4 mb-2 uppercase tracking-wider">Administración</p>

            <Link 
              to="/usuarios" 
              onClick={() => setSeccionActual('usuarios')}
              className="flex items-center gap-3 p-3 rounded-lg text-amber-400 hover:bg-amber-500/10 border border-amber-500/20 font-medium transition-all"
            >
              <span className="text-lg">👤</span> 
              Gestionar Cuentas
            </Link>

            <Link 
              to="/docentes" 
              onClick={() => setSeccionActual('docentes')}
              className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
            >
              <span className="text-lg">👨‍🏫</span> 
              Gestionar Docentes
            </Link>

            <Link 
              to="/grupos" 
              onClick={() => setSeccionActual('grupos')}
              className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
            >
              <span className="text-xl">🏫</span>
              <span className="font-medium">Aulas y Grupos</span>
            </Link>

            <Link 
              to="/reportes" 
              onClick={() => setSeccionActual('reportes')}
              className="flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white font-medium transition-all"
            >
              <span className="text-xl">📊</span>
              <span className="font-medium">Análisis de Datos</span>
            </Link>
          </>
        )}
      </nav>

      {/* Info del Usuario Logueado */}
      <div className="p-4 bg-slate-800 m-4 rounded-xl border border-slate-700 mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white uppercase shadow-lg">
            {usuario?.nombre?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">{usuario?.nombre || 'Usuario'}</p>
            <p className="text-[10px] text-blue-400 uppercase font-bold tracking-tighter">
              {usuario?.rol === 'admin' ? 'ADMINISTRADOR' : 'MAESTRO'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;