import React, { useState, useEffect } from 'react';
import servicios from '../../services/pacientes.service';
import { useNavigate } from 'react-router-dom';

function PacientesListado() {
    const navigate = useNavigate();
    const tituloPagina = 'Componente Pacientes Listado';
    const [pacientesListado, setPacientesListado] = useState([]);

    useEffect(() => {
        servicios.Buscar().then(data => setPacientesListado(data.Items));
    }, []);


    return (
        <div>
            <div className="tituloPagina">{tituloPagina}</div>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th style={{ width: "14%" }}>Numero Documento</th>
                        <th style={{ width: "14%" }}>Nombre</th>
                        <th style={{ width: "14%" }}>Apellido</th>
                        <th style={{ width: "14%" }}>Mail</th>
                        <th style={{ width: "14%" }}>Fecha Nacimiento</th>
                        <th style={{ width: "14%" }}>Provincia</th>
                        <th style={{ width: "14%" }}>Direccion</th>
                    </tr>
                </thead>
                <tbody>
                    {pacientesListado &&
                        pacientesListado.map((paciente) => (
                            <tr key={paciente.IdPaciente}>
                                <td>{paciente.NumDoc}</td>
                                <td>{paciente.Nombre}</td>
                                <td>{paciente.Apellido}</td>
                                <td>{paciente.Mail}</td>
                                <td>{paciente.FechaNac}</td>
                                <td>{paciente.Provincia}</td>
                                <td>{paciente.Direcc}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
            <div>
                <button className="btn btn-primary mx-1" onClick={() => navigate("/pacientesRegistro")}>Agregar</button>
            </div>
        </div>
    );
}

export default PacientesListado;