import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './components/Login.jsx';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import StatsGrid from './components/StatsGrid.jsx';
import StudentTable from './components/StudentTable.jsx';
import FormularioInscripcion from './components/FormularioInscripcion.jsx';
import GestionDocentes from './components/GestionDocentes.jsx';
import Reportes from './components/Reportes.jsx';
import Grupos from './components/Grupos.jsx';
import ExpedienteAlumno from './components/ExpedienteAlumno.jsx';
import EditarEstudiante from './components/EditarEstudiante.jsx';
import ListaUsuarios from './components/ListaUsuarios.jsx';
import GestionTalleres from './components/GestionTalleres.jsx'; 
import EscuelaFamiliar from './components/EscuelaFamiliar.jsx';
import GestionCAD from './components/GestionCAD.jsx';
import InstrumentoIDEA from './components/InstrumentoIdea.jsx';


// --- SUB-COMPONENTE PARA MANEJAR LA LÓGICA DE REDIRECCIÓN ---
// Esto es necesario para poder usar useNavigate()
const AppContent = ({ usuario, setUsuario, seccionActual, setSeccionActual, mostrarFormulario, setMostrarFormulario, refreshStudents, setRefreshStudents }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // EFECTO: Si el rol cambia a maestro y está en una ruta de admin, lo manda al inicio
  useEffect(() => {
    if (usuario?.rol === 'maestro') {
      const rutasAdmin = ['/usuarios', '/docentes', '/reportes', '/grupos'];
      if (rutasAdmin.includes(location.pathname)) {
        console.log("Acceso restringido: Redirigiendo al Panel de Alumnos");
        navigate('/');
        setSeccionActual('alumnos');
      }
    }
  }, [usuario?.rol, location.pathname, navigate, setSeccionActual]);

  return (
    /* CAMBIO: min-h-screen asegura que el Sidebar oscuro llegue hasta el final de la página */
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar usuario={usuario} setSeccionActual={setSeccionActual} seccionActual={seccionActual} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar 
          usuario={usuario} 
          onLogout={() => setUsuario(null)} 
          /* Aquí ya no pasamos onRoleChange para que no aparezca el botón de prueba */
        />

        <main className="flex-1 overflow-y-auto p-8 bg-gray-100">
          <Routes>
            {/* 1. PANEL DE ALUMNOS (INICIO) */}
            <Route path="/" element={
              <div className="animate-in fade-in duration-500">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800">Panel de Alumnos</h1>
                    <p className="text-gray-500 italic">Bienvenido, {usuario.nombre}</p>
                  </div>
                  <button 
                    onClick={() => setMostrarFormulario(!mostrarFormulario)}
                    className={`${mostrarFormulario ? 'bg-gray-500' : 'bg-blue-600'} text-white px-6 py-2 rounded-xl font-bold shadow-lg transition`}
                  >
                    {mostrarFormulario ? '← Volver al Listado' : '+ Inscribir Nuevo Niño'}
                  </button>
                </div>

                {!mostrarFormulario ? (
                  <>
                   <StatsGrid refreshKey={refreshStudents} />
                    <div className="mt-8 bg-white p-4 rounded-xl shadow">
                      <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">Listado General</h2>
                      <StudentTable refreshKey={refreshStudents} />
                    </div>
                  </>
                ) : (
                  <FormularioInscripcion onSuccess={() => { setMostrarFormulario(false); setRefreshStudents(r => r + 1); }} />
                )}
              </div>
            } />

            {/* 2. TALLERES METODOLÓGICOS */}
            <Route path="/talleres" element={<GestionTalleres usuario={usuario} />} />

            {/* 3. ESCUELA FAMILIAR */}
            <Route path="/escuela-familiar" element={<EscuelaFamiliar usuario={usuario} />} />

            {/* 4. GESTIÓN DE USUARIOS (Ruta Protegida) */}
            <Route path="/usuarios" element={usuario.rol === 'admin' ? <ListaUsuarios /> : <div className="p-10 text-center font-bold">No tienes permiso</div>} />

            {/* 5. EXPEDIENTES Y EDICIÓN */}
            <Route path="/estudiante/:id" element={<ExpedienteAlumno />} />
            
            <Route path="/editar-estudiante/:id" element={<EditarEstudiante />} />
            {/* --- NUEVA RUTA: INSTRUMENTO IDEA --- */}
            <Route path="/instrumento-idea" element={<InstrumentoIDEA usuario={usuario} />} />

            {/* 6. OTROS MÓDULOS */}
            <Route path="/docentes" element={<GestionDocentes />} />
            <Route path="/reportes" element={<Reportes />} />
            <Route path="/grupos" element={<Grupos />} />
            <Route path="/cad" element={<GestionCAD usuario={usuario} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  const [usuario, setUsuario] = useState(null); 
  const [seccionActual, setSeccionActual] = useState('alumnos');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [refreshStudents, setRefreshStudents] = useState(0);

  if (!usuario) {
    return <Login onLogin={(user) => setUsuario(user)} />;
  }

  return (
    <Router>
      <AppContent 
        usuario={usuario} 
        setUsuario={setUsuario}
        seccionActual={seccionActual}
        setSeccionActual={setSeccionActual}
        mostrarFormulario={mostrarFormulario}
        setMostrarFormulario={setMostrarFormulario}
        refreshStudents={refreshStudents}
        setRefreshStudents={setRefreshStudents}
      />
    </Router>
  );
}

export default App;