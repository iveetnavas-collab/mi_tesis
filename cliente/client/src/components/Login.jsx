import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [esRegistro, setEsRegistro] = useState(false);
  const [formData, setFormData] = useState({ nombre: '', usuario: '', password: '' });
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(''); // Limpiar mensajes previos
    
    try {
      const url = esRegistro 
        ? 'http://localhost:5000/api/usuarios' 
        : 'http://localhost:5000/api/usuarios/login';

      const bodyData = esRegistro 
        ? formData 
        : { usuario: formData.usuario, password: formData.password };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData)
      });

      // Validar si la respuesta es JSON para evitar el error de "Unexpected token <"
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("El servidor no respondió con JSON. Verifica que la ruta existe en el Backend.");
      }

      const data = await response.json();

      if (response.ok) {
        if (esRegistro) {
          alert("Usuario creado con éxito. Ahora puedes entrar.");
          setEsRegistro(false);
          setFormData({ nombre: '', usuario: '', password: '' });
        } else {
          // Si el login es correcto, pasamos los datos al estado global
          onLogin(data);
        }
      } else {
        // Errores controlados del backend (401, 404, etc)
        setMensaje(data.error || data.message || "Error en la operación");
      }
    } catch (err) {
      setMensaje("Error: No se pudo conectar con el servidor o la ruta es inválida.");
      console.error("Error detallado:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border-t-4 border-blue-600">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}
        </h2>
        <p className="text-center text-gray-500 mb-8 italic text-sm">Escuela Especial "Haydée Santamaría"</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {esRegistro && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Nombre Completo</label>
              <input name="nombre" type="text" required value={formData.nombre} onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                placeholder="Ej: Juan Pérez" />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Nombre de Usuario</label>
            <input name="usuario" type="text" required value={formData.usuario} onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
              placeholder="usuario123" />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Contraseña</label>
            <input name="password" type="password" required value={formData.password} onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
              placeholder="••••••••" />
          </div>

          {mensaje && (
            <div className="bg-red-50 border-l-4 border-red-500 p-3">
              <p className="text-red-700 text-center text-xs font-bold uppercase">{mensaje}</p>
            </div>
          )}

          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg transition-all transform active:scale-95">
            {esRegistro ? 'Registrarme' : 'Entrar al Sistema'}
          </button>
        </form>
      
<form onSubmit={handleSubmit}>
  {/* ... tus inputs de usuario y password ... */}
  <div className="text-center mt-4">
    <button 
      type="button"
      onClick={() => alert("Por políticas de seguridad de la institución, debe contactar al Administrador del sistema para resetear su clave.")}
      className="text-sm text-blue-600 hover:underline "
    >
      ¿Olvidaste tu contraseña?
    </button>
  </div>
</form>
        <div className="mt-6 text-center">
          <button 
            onClick={() => { setEsRegistro(!esRegistro); setMensaje(''); setFormData({ nombre: '', usuario: '', password: '' }); }}
            className="text-blue-600 text-sm font-semibold hover:underline"
          >
            {esRegistro ? '¿Ya tienes cuenta? Inicia Sesión' : '¿Eres nuevo? Regístrate aquí'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;