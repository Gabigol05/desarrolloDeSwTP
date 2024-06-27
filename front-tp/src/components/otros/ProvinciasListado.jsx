import React, { useState, useEffect } from 'react';
import servicios from '../../services/provincias.service';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../../styles/Servicios.css';
import clinicImage3 from '../../images/mapita.png';

function ProvinciasListado() {
    const navigate = useNavigate();
    const tituloPagina = 'Provincias en las que estamos';
    const [provinciasListado, setProvinciasListado] = useState([]);

    useEffect(() => {
        servicios.BuscarProvincias().then(data => setProvinciasListado(data.Items));
    }, []);


    return (
        <div className="container mt-5">
            <h4 className="consultaDatos text-center mb-5 display-5"><img src={clinicImage3} className="d-block w-10 fotito" alt="Clinic 3" />{tituloPagina}</h4>
            <table className="table table-striped table-hover">
                <thead>
                    <tr className="table-dark">
                        <th className='tablaSucurs' style={{ width: "30%" }}>Nombre</th>
                    </tr>
                </thead>
                <tbody>
                    {provinciasListado &&
                        provinciasListado.map((provincia) => (
                            <tr key={provincia.IdProvincia}>
                                <td>{provincia.Nombre}</td>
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

export default ProvinciasListado;