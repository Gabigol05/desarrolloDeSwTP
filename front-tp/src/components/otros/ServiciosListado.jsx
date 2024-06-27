import React, { useState, useEffect } from 'react';
import servicios from '../../services/servicios.service';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../../styles/Servicios.css';
import clinicImage3 from '../../images/3063176.png';

function ServiciosListado() {
    const navigate = useNavigate();
    const tituloPagina = 'Servicios que podes solicitar';
    const [serviciosListado, setServiciosListado] = useState([]);

    useEffect(() => {
        servicios.BuscarServicios().then(data => setServiciosListado(data.Items));
    }, []);


    return (
        <div className="container mt-5">
            <h4 className="consultaDatos text-center mb-5 display-5"><img src={clinicImage3} className="d-block w-10 fotito" alt="Clinic 3" />{tituloPagina}</h4>
            
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th className='tablaSucurs' style={{ width: "30%" }}>Descripcion</th>
                        <th className='tablaSucurs' style={{ width: "30%" }}>Télefono</th>
                        <th className='tablaSucurs' style={{ width: "30%" }}>Horarios</th>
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
            <div className="text-center mt-3 d-grid gap-2">
                <Link to='/inicio' className='btn btn-primary mx-1 mb-4'>Volver al inicio</Link>
            </div>
            
        </div>
    );
};

export default ServiciosListado;