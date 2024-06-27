import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { ModalDialog } from './components/ModalDialog.jsx';
import {Inicio} from './components/Inicio.jsx';
import {Menu} from './components/Menu.jsx';
// //Sucursales
import {SucursalesListado} from './components/sucursales/SucursalesListado.jsx';

//Pacientes
import {PacientesListado} from "./components/pacientes/PacientesListado"
import {PacientesRegistro} from "./components/pacientes/PacientesRegistro"
import {PacientesActualizacion} from "./components/pacientes/PacientesActualizacion"

import Servicios from './components/otros/ServiciosListado.jsx';
import Provincias from './components/otros/ProvinciasListado.jsx';
import ObraSocial from './components/otros/ObraSocialListado.jsx';
import Especialidades from './components/otros/EspecialidadesListado.jsx';
//tratamientos
import {TratamientosListado} from './components/tratamientos/TratamientosListado.jsx';
import {TratamientosRegistro} from './components/tratamientos/TratamientosRegistro.jsx';    
import {TratamientosActualizacion} from './components/tratamientos/TratamientosActualizacion.jsx';

//medicos
import {MedicosConsulta} from "./components/medicos/MedicosConsulta.jsx";
import {MedicosRegistro} from "./components/medicos/MedicosRegistro.jsx";
import {MedicosActualizacion} from './components/medicos/MedicosActualizacion.jsx';

function App() {
  return (
    <>
      <Router>
        <ModalDialog />
        <Menu />
        <div className= 'divBody'>
          <Routes>
            {/* Menu */}
            <Route path='/inicio' element={<Inicio />} />
            {/*Medicos*/}
            <Route path='/medicosConsulta' element={<MedicosConsulta />} />
            <Route path='/medicosRegistro' element={<MedicosRegistro/>} />
            <Route path='/medicosActualizacion/:Matricula' element={<MedicosActualizacion />} />
            {/* Sucursales */}
            <Route path='/sucursalesListado' element={<SucursalesListado />} />
                       
            {/*Pacientes*/}
            <Route path='/pacientesListado' element={<PacientesListado />} />
            <Route path='/registrarPaciente' element={<PacientesRegistro />} />
            <Route path='/actualizarPaciente/:IdPaciente' element={<PacientesActualizacion />} />
            {/*Servicios*/} 
            <Route path='/servicios' element={<Servicios />} />
            {/*Provincias*/}
            <Route path='/provincias' element={<Provincias />} />
            {/*Obra Social*/}
            <Route path='/obraSocial' element={<ObraSocial />} />
            {/*Especialidades*/}
            <Route path='/especialidades' element={<Especialidades />} />
            {/*Tratamientos*/}
            <Route path='/tratamientos' element={<TratamientosListado />} />
            <Route path='/tratamientosRegistro' element={<TratamientosRegistro />} />
            <Route path='/tratamientosActualizacion/:IdTratamiento' element={<TratamientosActualizacion />} />


          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
