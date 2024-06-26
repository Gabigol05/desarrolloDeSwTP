import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
//importar los componenes hijos!

import PacientesListado from './PacientesListado';
import PacientesRegistro from './PacientesRegistro';

export default function Pacientes() {
    const [mostrarListado, setMostrarListado] = useState(true);

    return (
        <div className="container_app">
            <h4>Componente Pacientes</h4>
            {mostrarListado ? <PacientesListado /> : <PacientesRegistro />}
        </div>
    );
}
