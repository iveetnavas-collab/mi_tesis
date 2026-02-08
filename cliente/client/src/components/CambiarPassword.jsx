import React, { useState } from 'react';

const CambiarPassword = ({ usuarioId }) => {
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const handleActualizar = async (e) => {
    e.preventDefault();

    if (password !== confirmar) {
      setMensaje({ texto: 'Las contraseñas no coinciden', tipo: 'error' });
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/usuarios/password/${usuarioId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nuevaPassword: password }),
      });

      if (res.ok) {
        setMensaje({ texto: '¡Contraseña actualizada con éxito!', tipo: 'exito' });
        setPassword('');
        setConfirmar('');
      }
    } catch (error) {
      setMensaje({ texto: 'Error de conexión', tipo: 'error' });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>🔐</span> Cambiar Contraseña
      </h2>

      {mensaje.texto && (
        <div className={`p-3 rounded-lg mb-4 text-sm font-bold ${
          mensaje.tipo === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {mensaje.texto}
        </div>
      )}

      <form onSubmit={handleActualizar} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nueva Contraseña</label>
          <input 
            type="password" 
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Confirmar Contraseña</label>
          <input 
            type="password" 
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
            required
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-900 transition-all shadow-lg mt-4"
        >
          Actualizar ahora
        </button>
      </form>
    </div>
  );
};

export default CambiarPassword;