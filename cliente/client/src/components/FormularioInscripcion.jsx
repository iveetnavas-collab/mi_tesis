import React, { useState } from 'react';

const FormularioInscripcion = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    // Área 1: Personales
    nombre_apellido: '',
    edad: '',
    sexo: 'Masculino',
    grado: '1ro',
    maestro: '',
    // Área 2: Familiares
    responsable: '',
    tipo_familia: 'Nuclear',
    diagnostico: '',
    // Área 3: Evaluación Técnica
    socializar: 'No',
    comunicacion_lenguaje: 'No Verbal',
    conducta: 'No Afectada',
    escolalia: 'No'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validación: Nombre sin números
    if (name === 'nombre_apellido') {
      const soloLetras = value.replace(/[0-9]/g, '');
      setFormData({ ...formData, [name]: soloLetras });
      return;
    }

    // Validación: Edad solo números (Máx 15)
    if (name === 'edad') {
      const soloNumeros = value.replace(/\D/g, '');
      if (soloNumeros !== '' && parseInt(soloNumeros) > 15) return;
      setFormData({ ...formData, [name]: soloNumeros });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const vacios = Object.values(formData).some(x => x === "");
    if (vacios) {
      alert("⚠️ Error: Todos los campos son obligatorios.");
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/estudiantes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("✅ Estudiante inscrito correctamente");
        onSuccess();
      }
    } catch (error) {
      alert("❌ Error de conexión");
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-5xl mx-auto">
      <h2 className="text-3xl font-black text-slate-800 mb-8 border-b pb-4">
        📝 Registro de Expediente Escolar
      </h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* BLOQUE 1: DATOS PERSONALES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-full">
            <h3 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">I. Información del Estudiante</h3>
          </div>
          <div className="flex flex-col gap-1 md:col-span-2">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Nombre Completo</label>
            <input name="nombre_apellido" value={formData.nombre_apellido} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-400 outline-none" placeholder="Nombre y Apellidos" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Edad (Máx 15)</label>
            <input name="edad" value={formData.edad} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-400 outline-none" placeholder="0-15" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Sexo</label>
            <select name="sexo" value={formData.sexo} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="No Especificado">No Especificado</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Grado</label>
            <select name="grado" value={formData.grado} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50">
              {['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo', '8vo', '9no'].map(g => (
                <option key={g} value={g}>{g} Grado</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Maestro Asignado</label>
            <input name="maestro" value={formData.maestro} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50" placeholder="Nombre del docente" />
          </div>
        </section>

        {/* BLOQUE 2: ENTORNO FAMILIAR Y CLÍNICO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
          <div className="col-span-full">
            <h3 className="text-purple-600 font-bold uppercase text-xs tracking-widest mb-4">II. Entorno Familiar y Diagnóstico</h3>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Responsable / Tutor</label>
            <input name="responsable" value={formData.responsable} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50" placeholder="Nombre del padre/tutor" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Tipo de Familia</label>
            <select name="tipo_familia" value={formData.tipo_familia} onChange={handleChange} className="p-3 border rounded-xl bg-gray-50">
              <option value="Nuclear">Nuclear</option>
              <option value="Extendida">Extendida</option>
              <option value="Monoparental">Monoparental</option>
              <option value="Reconstituida">Reconstituida</option>
            </select>
          </div>
          <div className="flex flex-col gap-1 col-span-full">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Diagnóstico Clínico General</label>
            <textarea name="diagnostico" value={formData.diagnostico} onChange={handleChange} rows="2" className="p-3 border rounded-xl bg-gray-50 resize-none" placeholder="Descripción breve del diagnóstico..." />
          </div>
        </section>

        {/* BLOQUE 3: EVALUACIÓN TÉCNICA (TEA) */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t bg-slate-50 p-6 rounded-2xl border-dashed border-2">
          <div className="col-span-full">
            <h3 className="text-emerald-600 font-bold uppercase text-[10px] tracking-[0.2em] mb-2">III. Evaluación de Áreas de Desarrollo</h3>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-slate-500 uppercase">Socialización</label>
            <select name="socializar" value={formData.socializar} onChange={handleChange} className="p-2 border rounded-lg bg-white font-bold text-sm text-slate-700">
              <option value="Sí">Sí</option>
              <option value="No">No</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-slate-500 uppercase">Comunicación / Lenguaje</label>
            <select name="comunicacion_lenguaje" value={formData.comunicacion_lenguaje} onChange={handleChange} className="p-2 border rounded-lg bg-white font-bold text-sm text-slate-700">
              <option value="Instrumental">Instrumental</option>
              <option value="Verbal">Verbal</option>
              <option value="No Verbal">No Verbal</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-slate-500 uppercase">Conducta</label>
            <select name="conducta" value={formData.conducta} onChange={handleChange} className="p-2 border rounded-lg bg-white font-bold text-sm text-slate-700">
              <option value="Afectada">Afectada</option>
              <option value="No Afectada">No Afectada</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-slate-500 uppercase">Escolalia</label>
            <select name="escolalia" value={formData.escolalia} onChange={handleChange} className="p-2 border rounded-lg bg-white font-bold text-sm text-slate-700">
              <option value="Sí">Sí</option>
              <option value="No">No</option>
            </select>
          </div>
        </section>

        <button type="submit" className="w-full bg-slate-800 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-slate-900 transition-all transform hover:scale-[1.01] active:scale-95 uppercase tracking-widest">
          Guardar y Crear Expediente
        </button>
      </form>
    </div>
  );
};

export default FormularioInscripcion;