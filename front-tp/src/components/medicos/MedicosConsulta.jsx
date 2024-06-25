import React, { useState, useEffect } from 'react';
import backend from '../../services/medicosServices.js';
import { Link, useNavigate } from 'react-router-dom';

export default function MedicosConsulta() {
    const [rows, setRows] = useState([])
    const [filter, setFilter] = useState('');
    const navigate = useNavigate()
    const loadData = async () => {
        try {
            const res = await backend.obtenerMedicos();
            setRows(res);
        }   
        catch (error) {
            console.error('Error al obtener los datos de los medicos:', error);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        const filasFiltradas = async () => {
            if(filter){
                try {
                const filasFiltradas = await backend.obtenerMedicoPorNombre(filter);
                setRows(filasFiltradas);
                } catch (error){
                console.error('Error al obtener los datos:', error);
                }
            } else {
                loadData();
            }
        };
        filasFiltradas();
    }, [filter]);

    const handleFilterChange = (e) => {
        setFilter(e.target.value);
    }
    
    const handleDeleteUser = async (Id_arbitro) => {
        await backend.eliminarArbitro(Id_arbitro)
        await loadData()
    }

    return (
        <div className="container mt-5">
            <h5 className="text-center mb-4">Consulta de Datos</h5>
            <div className='mb-4 mx-1'>
                <Link className='btn btn-primary' to='/registrarMedico'>Registrar Medico</Link>
            </div>
            <div className="mb-4">
                <input type="text" 
                className="form-control" 
                placeholder="Escriba el nombre del medico a buscar..." 
                value={filter} 
                onChange={handleFilterChange}
                />
            </div>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th scope="col">Matricula</th>
                            <th scope="col">Numero de Documento</th>
                            <th scope="col">Nombre</th>
                            <th scope="col">Apellido</th>                            
                            <th scope="col">Especialidad</th>                            
                        </tr>
                    </thead>
                    <tbody>
                        {
                        rows && rows.map((item) => {
                            return (
                                <tr key={item.Matricula}>
                                    <td>{item.NumDoc}</td>
                                    <td>{item.Nombre}</td>
                                    <td>{item.Apellido}</td>
                                    <td>{item.Especialidad}</td>                                    
                                    <td>
                                        <button
                                        onClick={async () => await handleDeleteUser(item.Matricula)}
                                        className="btn btn-danger"
                                        style={{
                                            backgroundColor: "#8B0000",
                                            border: "none",
                                            margin: "4px",
                                        }}
                                        >
                                        <i
                                            className="bi bi-trash-fill"
                                            style={{ fontSize: "16px", color: "white" }}
                                        ></i>
                                        Eliminar</button>

                                        <button
                                            onClick={() => navigate(`/actualizarArbitro/${item.Matricula}`)}
                                            className="btn btn-success"
                                            style={{
                                                backgroundColor: "#006400",
                                                border: "none",
                                                margin: "4px",
                                            }}
                                        >Actualizar</button>
                                    </td>
                                </tr>
                            )
                        })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
}
