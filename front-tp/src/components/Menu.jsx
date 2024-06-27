import React from "react";
import { NavLink} from "react-router-dom";

function Menu() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-md ">
      <div className="container-fluid">
        <a className="navbar-brand" href="#!">
          <i className="fa fa-industry"></i>
          &nbsp;<i>Clinicas Privadas</i>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/inicio">
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/sucursalesListado">
                Nuestras Sucursales
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/medicosConsulta">
                Nuestros Médicos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/pacientesListado">
                Listado de Pacientes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/servicios">
                Servicios
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/provincias">
                Provincias
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/obraSocial">
                Obra Social
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/especialidades">
                Especialidades
              </NavLink>
            </li>
           <li className="nav-item">
              <NavLink className="nav-link" to="/tratamientos">
                Tratamientos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/aboutus">
                Sobre Nosotros
              </NavLink>
            </li>             
          </ul>
        </div>
      </div>
      
    </nav>
    
  );
}


export {Menu};