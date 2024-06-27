import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ModalDialog } from './components/ModalDialog.jsx';
import { Inicio } from './components/Inicio.jsx';
import { Menu } from './components/Menu.jsx';

import { SucursalesRegistro } from './components/sucursales/SucursalesRegistro.jsx';
import { SucursalesActualizacion } from "./components/sucursales/SucursalesActualizacion.jsx";
import { SucursalesListado } from './components/sucursales/SucursalesListado.jsx';

import { PacientesListado } from "./components/pacientes/PacientesListado";
import { PacientesRegistro } from "./components/pacientes/PacientesRegistro";
import { PacientesActualizacion } from "./components/pacientes/PacientesActualizacion";

import Servicios from './components/otros/ServiciosListado.jsx';

import Provincias from './components/otros/ProvinciasListado.jsx';
import ObraSocial from './components/otros/ObraSocialListado.jsx';

import Especialidades from './components/otros/EspecialidadesListado.jsx';

import { TratamientosListado } from './components/tratamientos/TratamientosListado.jsx';
import { TratamientosRegistro } from './components/tratamientos/TratamientosRegistro.jsx';
import { TratamientosActualizacion } from './components/tratamientos/TratamientosActualizacion.jsx';

import { MedicosConsulta } from "./components/medicos/MedicosConsulta.jsx";
import { MedicosRegistro } from "./components/medicos/MedicosRegistro.jsx";
import { MedicosActualizacion } from './components/medicos/MedicosActualizacion.jsx';

import AboutUs from './components/AboutUs.jsx';

function App() {
  return (
    <>
      <Router>
        <ModalDialog />
        <Menu />
        <div className='divBody'>
          <Routes>
            <Route path="/" element={<Navigate replace to="/inicio" />} />
            <Route path='/inicio' element={<Inicio />} />

            <Route path='/medicosConsulta' element={<MedicosConsulta />} />
            <Route path='/medicosRegistro' element={<MedicosRegistro />} />
            <Route path='/medicosActualizacion/:Matricula' element={<MedicosActualizacion />} />

            <Route path='/sucursalesRegistro' element={<SucursalesRegistro />} />
            <Route path='/sucursalesActualizacion/:IdSucursal' element={<SucursalesActualizacion />} />
            <Route path='/sucursalesListado' element={<SucursalesListado />} />

            <Route path='/pacientesListado' element={<PacientesListado />} />
            <Route path='/registrarPaciente' element={<PacientesRegistro />} />
            <Route path='/actualizarPaciente/:IdPaciente' element={<PacientesActualizacion />} />

            <Route path='/servicios' element={<Servicios />} />

            <Route path='/provincias' element={<Provincias />} />

            <Route path='/obraSocial' element={<ObraSocial />} />

            <Route path='/especialidades' element={<Especialidades />} />

            <Route path='/tratamientos' element={<TratamientosListado />} />
            <Route path='/tratamientosRegistro' element={<TratamientosRegistro />} />
            <Route path='/tratamientosActualizacion/:IdTratamiento' element={<TratamientosActualizacion />} />
            <Route path='/aboutus' element={<AboutUs />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;