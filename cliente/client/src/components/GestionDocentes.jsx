import React, { useState, useEffect } from 'react';

const GestionDocentes = () => {
    const [docentes, setDocentes] = useState([]);
    const [nuevoDocente, setNuevoDocente] = useState({ nombre: '', especialidad: '' });
    const [editingId, setEditingId] = useState(null);
    const [editDocente, setEditDocente] = useState({ nombre: '', especialidad: '' });
    const [error, setError] = useState("");

    const cargarDocentes = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/docentes');
            setDocentes(await res.json());
        } catch (err) {
            console.error("Error al cargar:", err);
        }
    };

    // ESTA ES LA FUNCIÓN QUE LLAMAREMOS (Se llama guardarDocente)
    const guardarDocente = async (e) => {
        if (e) e.preventDefault();
        setError("");

        // Validación: Solo nombre y especialidad (ya que no tienes input de correo)
        if (!nuevoDocente.nombre || !nuevoDocente.especialidad) {
            setError("⚠️ Todos los campos son obligatorios.");
            return;
        }

        try {
            const res = await fetch('http://localhost:5000/api/docentes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(nuevoDocente)
            });

            if (res.ok) {
                setNuevoDocente({ nombre: '', especialidad: '' });
                cargarDocentes();
            }
        } catch (err) {
            setError("Error de conexión con el servidor");
        }
    };

    const guardarEdicion = async (id) => {
        if (!editDocente.nombre || !editDocente.especialidad) return;
        
        await fetch(`http://localhost:5000/api/docentes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editDocente)
        });
        setEditingId(null);
        cargarDocentes();
    };

    useEffect(() => { cargarDocentes(); }, []);

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-slate-800">Gestión de Personal</h2>

            {error && <p className="text-red-500 mb-4 font-medium">{error}</p>}

            {/* FORMULARIO DE REGISTRO */}
            <form 
                onSubmit={guardarDocente} // <--- NOMBRE CORREGIDO AQUÍ
                className="flex gap-2 mb-6"
            >
                <input 
                    placeholder="Nombre del Docente" 
                    className="border p-2 rounded w-full focus:ring-2 focus:ring-green-400 outline-none" 
                    value={nuevoDocente.nombre} 
                    onChange={e => setNuevoDocente({...nuevoDocente, nombre: e.target.value})}
                    required 
                />
                <input 
                    placeholder="Especialidad (ej. Psicopedagogo)" 
                    className="border p-2 rounded w-full focus:ring-2 focus:ring-green-400 outline-none" 
                    value={nuevoDocente.especialidad} 
                    onChange={e => setNuevoDocente({...nuevoDocente, especialidad: e.target.value})}
                    required 
                />
                <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700 transition shadow">
                    Registrar
                </button>
            </form>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-slate-100 border-b">
                        <th className="p-3 text-left">Nombre</th>
                        <th className="p-3 text-left">Especialidad</th>
                        <th className="p-3 text-left">Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {docentes.map(d => (
                        <tr key={d.id} className="border-b hover:bg-slate-50">
                            {editingId === d.id ? (
                                <td colSpan="3" className="p-2">
                                    <form 
                                        onSubmit={(e) => { e.preventDefault(); guardarEdicion(d.id); }}
                                        className="flex gap-2 bg-slate-50 p-2 rounded"
                                    >
                                        <input 
                                            className="border p-2 rounded flex-1" 
                                            value={editDocente.nombre} 
                                            onChange={e => setEditDocente({...editDocente, nombre: e.target.value})} 
                                            required 
                                        />
                                        <input 
                                            className="border p-2 rounded flex-1" 
                                            value={editDocente.especialidad} 
                                            onChange={e => setEditDocente({...editDocente, especialidad: e.target.value})} 
                                            required 
                                        />
                                        <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded font-bold">Guardar</button>
                                        <button type="button" onClick={() => setEditingId(null)} className="bg-gray-400 text-white px-3 py-1 rounded">Cancelar</button>
                                    </form>
                                </td>
                            ) : (
                                <>
                                    <td className="p-3 font-medium text-slate-700">{d.nombre}</td>
                                    <td className="p-3 text-slate-600">{d.especialidad}</td>
                                    <td className="p-3">
                                        <button 
                                            className="text-blue-600 font-bold mr-4 hover:underline" 
                                            onClick={() => { 
                                                setEditingId(d.id); 
                                                setEditDocente({ nombre: d.nombre, especialidad: d.especialidad }); 
                                            }}
                                        >
                                            Editar
                                        </button>
                                        <button 
                                            className="text-red-500 font-bold hover:underline" 
                                            onClick={async () => {
                                                if(window.confirm(`¿Seguro que deseas eliminar a ${d.nombre}?`)) {
                                                    await fetch(`http://localhost:5000/api/docentes/${d.id}`, {method: 'DELETE'});
                                                    cargarDocentes();
                                                }
                                            }}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default GestionDocentes;