import React, { useState, useEffect } from 'react';
import servicios from '../../services/provincias.service';
import { useNavigate } from 'react-router-dom';

function ProvinciasListado() {
    const navigate = useNavigate();
    const tituloPagina = 'Provincias en las que estamos';
    const [provinciasListado, setProvinciasListado] = useState([]);

    useEffect(() => {
        servicios.BuscarProvincias().then(data => setProvinciasListado(data.Items));
    }, []);


    return (
        <div className="container mt-5">
            <h4 className="text-center mb-4">{tituloPagina}</h4>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th style={{ width: "30%" }}>Nombre</th>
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
            
        </div>
    );
};

export default ProvinciasListado;