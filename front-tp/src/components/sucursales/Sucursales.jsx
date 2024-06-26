import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import SucursalesListado from './SucursalesListado';
import SucursalesRegistro from './SucursalesRegistro';

const Sucursales = () => {
    const [mostrarListado, setMostrarListado] = useState(true);

    return (
        <div className="container_app">
            <h4>SUCURSALES</h4>
            {mostrarListado ? <SucursalesListado /> : <SucursalesRegistro />}
        </div>
    );
};
export default Sucursales;
