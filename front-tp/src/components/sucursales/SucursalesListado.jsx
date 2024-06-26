import React, { useState, useEffect } from 'react';
import servicios from '../../services/sucursales.service';
import { useNavigate } from 'react-router-dom';

function SucursalesListado() {
    const navigate = useNavigate();
    const [sucursalesListado, setSucursalesListado] = useState([]);

    useEffect(() => {
        servicios.obtenerSucursales().then(sucursal => setSucursalesListado(sucursal.Items));
    }, []);


    return (
        <div>
            <h5>Listado de Sucursales</h5>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th style={{ width: "30%" }}>Nombre</th>
                        <th style={{ width: "30%" }}>Provincia</th>
                        <th style={{ width: "30%" }}>Dirección</th>
                    </tr>
                </thead>
                <tbody>
                    {sucursalesListado &&
                        sucursalesListado.map((sucursal) => (
                            <tr key={sucursal.IdSucursal}>
                                <td>{sucursal.Nombre}</td>
                                <td>{sucursal.Provincia}</td>
                                <td>{sucursal.Direcc}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
            <div>
                <button className="btn btn-primary mx-1" onClick={() => navigate("/sucursalesresgistro")}>Agregar</button>
            </div>
        </div>
    );
};

export default SucursalesListado;