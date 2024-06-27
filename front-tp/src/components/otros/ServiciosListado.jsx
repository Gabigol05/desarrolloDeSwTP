import React, { useState, useEffect } from 'react';
import servicios from '../../services/servicios.service';
import { useNavigate } from 'react-router-dom';

function ServiciosListado() {
    const navigate = useNavigate();
    const tituloPagina = 'Servicios que podes solicitar';
    const [serviciosListado, setServiciosListado] = useState([]);

    useEffect(() => {
        servicios.BuscarServicios().then(data => setServiciosListado(data.Items));
    }, []);


    return (
        <div className="container mt-5">
            <h4 className="text-center mb-4">{tituloPagina}</h4>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th style={{ width: "30%" }}>Descripcion</th>
                        <th style={{ width: "30%" }}>Télefono</th>
                        <th style={{ width: "30%" }}>Horarios</th>
                    </tr>
                </thead>
                <tbody>
                    {serviciosListado &&
                        serviciosListado.map((servicio) => (
                            <tr key={servicio.IdServicio}>
                                <td>{servicio.Descripcion}</td>
                                <td>{servicio.NroTelefono}</td>
                                <td>{servicio.Horarios}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
            
        </div>
    );
};

export default ServiciosListado;