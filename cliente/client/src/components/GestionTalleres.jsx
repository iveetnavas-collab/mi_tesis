import React, { useEffect, useState } from 'react';

const GestionTalleres = ({ usuario }) => {
  // Debug para verificar en consola: F12 -> Console
  console.log("Datos del usuario recibidos:", usuario);

  const [talleres, setTalleres] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [nuevoTaller, setNuevoTaller] = useState({ tema: '', objetivo: '', acuerdos: '', facilitador: '' });
  const [editando, setEditando] = useState(null);

  // Normalizamos el rol para evitar errores de mayúsculas
  const role = usuario?.rol?.toLowerCase().trim() || '';
  const esAdmin = role === 'admin' || role === 'administrador';
  const esLectura = role === 'maestro' || role === 'maetro' || role === 'docente' || role === 'teacher';

  useEffect(() => {
    cargarTalleres();
  }, []);

  const cargarTalleres = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/talleres');
      const data = await res.json();
      setTalleres(data);
    } catch (error) {
      console.error("Error al cargar talleres:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!esAdmin) return alert("No tienes permisos de administrador.");

    const metodo = editando ? 'PUT' : 'POST';
    const url = editando ? `http://localhost:5000/api/talleres/${editando}` : 'http://localhost:5000/api/talleres';

    try {
      const res = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoTaller)
      });
      
      if (res.ok) {
        setNuevoTaller({ tema: '', objetivo: '', acuerdos: '', facilitador: '' });
        setEditando(null);
        cargarTalleres();
      }
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const eliminarTaller = async (id) => {
    if (!esAdmin) return alert("No tienes permisos de administrador.");
    if (!window.confirm("¿Estás seguro de eliminar este registro?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/talleres/${id}`, { method: 'DELETE' });
      if (res.ok) cargarTalleres();
      else console.error('Error al eliminar, estado:', res.status);
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  // Filtrado para el buscador (RF 32)
  const talleresFiltrados = talleres.filter(t => 
    t.tema.toLowerCase().includes(filtro.toLowerCase()) || 
    t.facilitador?.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="p-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">🛠️ Talleres Metodológicos</h1>
          <p className="text-slate-500">Historial de capacitaciones y acuerdos técnicos.</p>
        </div>
        <input 
          type="text"
          placeholder="Buscar taller o ponente..."
          className="p-2 border rounded-xl shadow-sm outline-none focus:ring-2 focus:ring-blue-400 w-full md:w-64"
          onChange={(e) => setFiltro(e.target.value)}
        />
      </header>

      {/* FORMULARIO: Solo Admin */}
      {esAdmin ? (
        <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-blue-600 mb-10">
          <h2 className="text-sm font-bold text-blue-600 uppercase mb-4">
            {editando ? '📝 Editando Taller' : '➕ Nuevo Registro Técnico'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input 
              className="col-span-2 md:col-span-1 p-3 border rounded-xl bg-gray-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Tema del taller"
              value={nuevoTaller.tema} 
              onChange={e => setNuevoTaller({...nuevoTaller, tema: e.target.value})} 
              required 
            />
            <input 
              className="col-span-2 md:col-span-1 p-3 border rounded-xl bg-gray-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Facilitador"
              value={nuevoTaller.facilitador} 
              onChange={e => setNuevoTaller({...nuevoTaller, facilitador: e.target.value})} 
            />
            <textarea 
              className="col-span-2 p-3 border rounded-xl bg-gray-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Acuerdos y conclusiones principales..."
              rows="3" 
              value={nuevoTaller.acuerdos} 
              onChange={e => setNuevoTaller({...nuevoTaller, acuerdos: e.target.value})} 
            />
            <div className="col-span-2 flex gap-3">
              <button type="submit" className={`flex-1 py-3 rounded-xl font-bold text-white shadow-md transition-all ${editando ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                {editando ? 'Actualizar Registro' : 'Guardar en Historial'}
              </button>
              {editando && (
                <button type="button" onClick={() => { setEditando(null); setNuevoTaller({tema:'', facilitador:'', acuerdos:''}); }} className="bg-gray-200 px-6 rounded-xl font-bold">Cancelar</button>
              )}
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-10 rounded-r-xl shadow-sm">
          <p className="text-blue-800 text-sm font-medium">✨ <b>Modo Lectura:</b> Puedes consultar los acuerdos técnicos de la institución.</p>
        </div>
      )}

      {/* LISTADO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {talleresFiltrados.map(t => (
          <div key={t.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all relative group">
            <div className="flex justify-between mb-4">
              <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full">{new Date(t.fecha).toLocaleDateString()}</span>
              {esAdmin && (
                <div className="flex gap-2">
                  <button onClick={() => {
                    if (!esAdmin) return alert('No tienes permisos de administrador.');
                    setEditando(t.id);
                    setNuevoTaller({ tema: t.tema || '', objetivo: t.objetivo || '', acuerdos: t.acuerdos || '', facilitador: t.facilitador || '' });
                    window.scrollTo({top:0, behavior:'smooth'});
                  }} className="text-amber-500 hover:scale-120 transition">✏️</button>
                  <button onClick={() => eliminarTaller(t.id)} className="text-red-400 hover:scale-120 transition">🗑️</button>
                </div>
              )}
            </div>
            <h4 className="font-black text-slate-800 text-lg uppercase mb-1">{t.tema}</h4>
            <p className="text-xs text-slate-400 mb-4 font-bold tracking-tight">PONENTE: <span className="text-blue-500">{t.facilitador}</span></p>
            <div className="bg-slate-50 p-4 rounded-2xl border-l-4 border-slate-300">
              <p className="text-sm text-slate-600 leading-relaxed italic">"{t.acuerdos}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GestionTalleres;