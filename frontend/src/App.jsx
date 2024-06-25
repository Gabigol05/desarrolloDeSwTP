// App.jsx

import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login';

const App = () => {
  return (
    <Router>
      <div className="container-fluid">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/inicio" element={<div>Contenido de Inicio</div>} />
          <Route path="/" element={<Navigate to="/login" />} /> {/* Ruta por defecto */}
          <Route path="*" element={<Navigate to="/inicio" replace />} /> {/* Redirige cualquier otra ruta a /inicio */}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
