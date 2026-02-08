import React, { useEffect, useState } from 'react';

const ListaUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  // Estados para el Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null); // null = Crear, {datos} = Editar
  const [formData, setFormData] = useState({ nombre: '', usuario: '', password: '', rol: 'maestro' });

  const obtenerUsuarios = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/usuarios');
      const data = await res.json();
      setUsuarios(data);
      setCargando(false);
    } catch (error) { console.error("Error:", error); }
  };

  useEffect(() => { obtenerUsuarios(); }, []);

  const abrirModal = (usuario = null) => {
    if (usuario) {
      setEditando(usuario.id);
      setFormData({ nombre: usuario.nombre, usuario: usuario.usuario, password: '', rol: usuario.rol });
    } else {
      setEditando(null);
      setFormData({ nombre: '', usuario: '', password: '', rol: 'maestro' });
    }
    setModalAbierto(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editando 
      ? `http://localhost:5000/api/usuarios/${editando}` 
      : 'http://localhost:5000/api/usuarios';
    
    const metodo = editando ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editando ? "Usuario actualizado" : "Usuario creado");
        setModalAbierto(false);
        obtenerUsuarios();
      }
    } catch (error) { alert("Error en la operación"); }
  };

  const eliminarUsuario = async (id) => {
    if (window.confirm("¿Eliminar este usuario?")) {
      await fetch(`http://localhost:5000/api/usuarios/${id}`, { method: 'DELETE' });
      obtenerUsuarios();
    }
  };

  if (cargando) return <div className="p-10 text-center">Cargando...</div>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Usuarios</h1>
          <button 
            onClick={() => abrirModal()}
            className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 shadow-md"
          >
            + Nuevo Usuario
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="p-4">Nombre</th>
                <th className="p-4">Usuario</th>
                <th className="p-4">Rol</th>
                <th className="p-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(u => (
                <tr key={u.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{u.nombre}</td>
                  <td className="p-4 text-gray-500">@{u.usuario}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${u.rol === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                      {u.rol.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <button onClick={() => abrirModal(u)} className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600">✏️</button>
                    <button onClick={() => eliminarUsuario(u.id)} className="bg-red-500 text-white p-2 rounded hover:bg-red-600">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL PARA CREAR / EDITAR */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold mb-6">{editando ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                placeholder="Nombre Completo" 
                className="w-full border p-3 rounded-lg"
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                required
              />
              <input 
                placeholder="Nombre de Usuario" 
                className="w-full border p-3 rounded-lg"
                value={formData.usuario}
                onChange={(e) => setFormData({...formData, usuario: e.target.value})}
                required
              />
              {!editando && (
                <input 
                  type="password"
                  placeholder="Contraseña" 
                  className="w-full border p-3 rounded-lg"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
              )}
              <select 
                className="w-full border p-3 rounded-lg"
                value={formData.rol}
                onChange={(e) => setFormData({...formData, rol: e.target.value})}
              >
                <option value="maestro">Maestro</option>
                <option value="admin">Administrador</option>
              </select>
              <div className="flex gap-2 pt-4">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">Guardar</button>
                <button type="button" onClick={() => setModalAbierto(false)} className="flex-1 bg-gray-200 py-3 rounded-xl font-bold">Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaUsuarios;