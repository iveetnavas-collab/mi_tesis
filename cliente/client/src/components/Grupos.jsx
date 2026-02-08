import React, { useState, useEffect } from 'react';

const Grupos = () => {
  const [grupos, setGrupos] = useState([]);
  const [nuevoGrupo, setNuevoGrupo] = useState({ nombre: '', capacidad: 5, ubicacion: '' });
  const [editandoId, setEditandoId] = useState(null); // Para saber qué aula estamos editando

  const cargarGrupos = async () => {
    const res = await fetch('http://localhost:5000/api/grupos');
    const data = await res.json();
    setGrupos(data);
  };

  const guardarGrupo = async (e) => {
    e.preventDefault();
    const metodo = editandoId ? 'PUT' : 'POST';
    const url = editandoId 
      ? `http://localhost:5000/api/grupos/${editandoId}` 
      : 'http://localhost:5000/api/grupos';

    await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoGrupo)
    });

    setNuevoGrupo({ nombre: '', capacidad: 5, ubicacion: '' });
    setEditandoId(null);
    cargarGrupos();
  };

  const prepararEdicion = (grupo) => {
    setEditandoId(grupo.id);
    setNuevoGrupo({ 
      nombre: grupo.nombre, 
      capacidad: grupo.capacidad, 
      ubicacion: grupo.ubicacion 
    });
  };

  const eliminarGrupo = async (id) => {
    if (window.confirm('¿Eliminar esta aula?')) {
      await fetch(`http://localhost:5000/api/grupos/${id}`, { method: 'DELETE' });
      cargarGrupos();
    }
  };

  useEffect(() => { cargarGrupos(); }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-slate-800">🏫 Gestión de Infraestructura</h2>
      
      {/* Formulario Dinámico (Crear o Editar) */}
      <form onSubmit={guardarGrupo} className="bg-white p-6 rounded-xl shadow-md mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end border-t-4 border-blue-500">
        <div>
          <label className="block text-sm font-bold text-gray-700">Nombre</label>
          <input type="text" className="mt-1 w-full border rounded p-2" value={nuevoGrupo.nombre}
            onChange={(e) => setNuevoGrupo({...nuevoGrupo, nombre: e.target.value})} required />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700">Ubicación</label>
          <input type="text" className="mt-1 w-full border rounded p-2" value={nuevoGrupo.ubicacion}
            onChange={(e) => setNuevoGrupo({...nuevoGrupo, ubicacion: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700">Capacidad</label>
          <input type="number" className="mt-1 w-full border rounded p-2" value={nuevoGrupo.capacidad}
            onChange={(e) => setNuevoGrupo({...nuevoGrupo, capacidad: e.target.value})} />
        </div>
        <div className="flex gap-2">
          <button className={`flex-1 p-2 rounded font-bold text-white ${editandoId ? 'bg-orange-500' : 'bg-blue-600'}`}>
            {editandoId ? 'Actualizar' : 'Guardar'}
          </button>
          {editandoId && (
            <button type="button" onClick={() => {setEditandoId(null); setNuevoGrupo({nombre:'', capacidad:5, ubicacion:''})}} className="bg-gray-400 text-white p-2 rounded">
              X
            </button>
          )}
        </div>
      </form>

      {/* Tabla con Botón Modificar */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Aula</th>
              <th className="p-4">Capacidad</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {grupos.map(g => (
              <tr key={g.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-bold">{g.nombre}</td>
                <td className="p-4">{g.ubicacion || '---'}</td>
                <td className="p-4">{g.capacidad}</td>
                <td className="p-4 flex justify-center gap-4">
                  <button onClick={() => prepararEdicion(g)} className="text-orange-600 font-bold hover:underline">
                    ✏️ Modificar
                  </button>
                  <button onClick={() => eliminarGrupo(g.id)} className="text-red-600 font-bold hover:underline">
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Grupos;