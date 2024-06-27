import React, { useState, useEffect } from 'react';
import servicios from '../../services/especialidades.service';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/Servicios.css';
import clinicImage3 from '../../images/especialidades.png';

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
            <h4 className="consultaDatos text-center mb-5 display-5"><img src={clinicImage3} className="d-block w-10 fotito" alt="Clinic 3" />{tituloPagina}</h4>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">                        
                        <tr>
                            <th className='tablaSucurs' scope="col">IdEspecialidad</th>
                            <th className='tablaSucurs' scope="col">Nombre</th>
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
            <div className="text-center mt-3 d-grid gap-2">
                <Link to='/inicio' className='btn btn-primary mx-1 mb-4'>Volver al inicio</Link>
            </div>
        </div>
    );
};

export {EspecialidadesListado};