import React, { useState, useEffect } from 'react';
import servicios from '../../services/obraSocial.service';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/Servicios.css';
import clinicImage3 from '../../images/descarga.png';

function ObraSocialListado() {
    const [obraSocialListado, setObraSocialListado] = useState([]);
    const navigate = useNavigate();
    const tituloPagina = 'Obras Sociales con las que trabajamos';

    useEffect(() => {
        servicios.BuscarObraSocial().then(data => setObraSocialListado(data.Items));
    }, []);

    return (
        <div className="container mt-5">
            <h4 className="consultaDatos text-center mb-5 display-5"><img src={clinicImage3} className="d-block w-10 fotito" alt="Clinic 3" />{tituloPagina}</h4>

            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th className='tablaSucurs' scope="col">IdObraSocial</th>
                            <th className='tablaSucurs' scope="col">Nombre</th>
                        </tr>
                    </thead>
                    <tbody>
                        {obraSocialListado && obraSocialListado.map((item) => {
                            return (
                                <tr key={item.IdObraSocial}>
                                    <td>{item.IdObraSocial}</td>
                                    <td>{item.Nombre}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
            <div className="text-center mt-3 d-grid gap-2">
                <Link to='/inicio' className='btn btn-primary mx-1 mb-4'>Volver al inicio</Link>
            </div>
        </div>
    );
};

export default ObraSocialListado;