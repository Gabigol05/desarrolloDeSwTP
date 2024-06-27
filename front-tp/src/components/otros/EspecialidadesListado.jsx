import React, { useState, useEffect } from 'react';
import servicios from '../../services/especialidades.service';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';

export default function EspecialidadesListado() {
    const [rows, setRows] = useState([]) 
    const navigate = useNavigate();
    const tituloPagina = 'Nuestras Especialidades';
    const [especialidadesListado, setEspecialidadesListado] = useState([]);

    // useEffect(() => {
    //     servicios.BuscarEspecialidades().then(data => setEspecialidadesListado(data.Items));
    // }, []);

    
    const loadData = async () => {
        try {
            const res = await servicios.BuscarEspecialidades();
            setRows(res.Items);
        }
        catch (error) {
            console.error('Error al obtener los datos:', error);
        }
    }

    useEffect(() => {
        loadData();
    }, []);



    return (
        <div className="container mt-5">
            <h4 className="text-center mb-4">{tituloPagina}</h4>
    
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">                        
                        <tr>
                            <th scope="col">IdEspecialidad</th>
                            <th scope="col">Nombre</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        rows && rows.map((item) => {
                            return (
                                <tr key={item.IdEspecialidad}>
                                    <td>{item.IdEspecialidad}</td>
                                    <td>{item.Nombre}</td>
                                </tr>
                            )
                        })
                        }
                    </tbody>
                </table>
            </div>
            <div className="text-center mt-4">
                <Link to='/inicio' className='btn btn-primary mx-1 mb-4'>Volver al inicio</Link>
            </div>
        </div>
    );
};

export {EspecialidadesListado};