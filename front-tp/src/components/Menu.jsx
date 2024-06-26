import React from 'react';
import { NavLink } from 'react-router-dom';

const Menu = () => {
  return (
    <div style={{ backgroundColor: 'green', padding: '10px' }}>
      <nav>
        <NavLink to="/" style={{ marginRight: '10px', color: 'white', textDecoration: 'none' }}>
          Inicio
        </NavLink>
        <NavLink to="/medicosregistro" style={{ marginRight: '10px', color: 'white', textDecoration: 'none' }}>
          Registro
        </NavLink>
        <NavLink to="/medicos/medicosconsulta" style={{ color: 'white', textDecoration: 'none' }}>
          Nuestros Medicos
        </NavLink>
        <NavLink to="/sucursales/sucursales" style={{ color: 'white', textDecoration: 'none' }}>
          Sucursales
        </NavLink>        
        <NavLink to="/pacientes/pacientes" style={{ color: 'white', textDecoration: 'none' }}>
          Pacientes
        </NavLink>
      </nav>
    </div>
  );
};

export default Menu;