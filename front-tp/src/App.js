import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Menu from './components/Menu.jsx';
//medicos
import MedicosConsulta from "./components/medicos/MedicosConsulta.jsx";
import MedicoRegistro from "./components/medicos/MedicosRegistro.jsx";




function App() {
  return (
    <div>
      <Router>
        <div>
          <Routes>
            {/* Menu */}
            <Route path='/' element={<Menu />} />
            {/*Medicos*/}
            <Route path='/medicos/medicosConsulta' element={<MedicosConsulta />} />
            <Route path='/medicos/medicosRegistro' element={<MedicoRegistro/>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
