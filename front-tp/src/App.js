import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Menu from './components/Menu.jsx';
//medicos
import MedicosConsulta from "./components/medicos/MedicosConsulta.jsx";
import MedicoRegistro from "./components/medicos/MedicosRegistro.jsx";
//Sucursales
import SucursalesListado from './components/sucursales/SucursalesListado.jsx';
import SucursalesRegistro from './components/sucursales/SucursalesRegistro.jsx';
import Sucursales from './components/sucursales/Sucursales.jsx';
//Pacientes
import Pacientes from './components/pacientes/Pacientes.jsx';
import PacientesListado from './components/pacientes/PacientesListado.jsx';
import PacientesRegistro from './components/pacientes/PacientesRegistro.jsx';



function App() {
  return (
    <div>
      <Router>
        <div>
          <Routes>
            {/* Menu */}
            <Route path='/' element={<Menu />} />
            {/*Medicos*/}
            <Route path='/medicosConsulta' element={<MedicosConsulta />} />
            <Route path='/medicosRegistro' element={<MedicoRegistro/>} />
            {/*Sucursales*/}
            <Route path='/sucursales' element={<Sucursales />} />
            <Route path='/sucursalesListado' element={<SucursalesListado />} />
            <Route path='/sucursalesRegistro' element={<SucursalesRegistro/>} />            
            {/*Pacientes*/}
            <Route path='/pacientes' element={<Pacientes />} />
            <Route path='/pacientesListado' element={<PacientesListado/>} />
            <Route path='/pacientesRegistro' element={<PacientesRegistro/>} />
            
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
