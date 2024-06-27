import React, { useState, useEffect } from 'react';
import backend from '../../services/medicos.service.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';

export default function MedicosConsulta() {
    const [rows, setRows] = useState([])    
    const [filter, setFilter] = useState('');
    const navigate = useNavigate()

    const loadData = async () => {
        try {
            const res = await backend.Buscar();
            setRows(res.Items);
        }
        catch (error) {
            console.error('Error al obtener los datos:', error);
        }
    }

    useEffect(() => {
        loadData();
    }, []);


    useEffect(() => {
        const filasFiltradas = async () => {
            if(filter){
                try {
                    let resultado = await backend.obtenerPorMatricula(filter);
                    console.log(resultado);
                    // Verifica si el resultado no es un array y conviértelo en uno si es necesario
                    if (!Array.isArray(resultado)) {
                        resultado = [resultado]; // Convierte el objeto en un array de un solo elemento
                    }
                    setRows(resultado);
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

    function confirmarYEliminar(Matricula) {
        // Paso 1: Mostrar un cuadro de diálogo de confirmación
        const esConfirmado = window.confirm("¿Estás seguro de que deseas eliminar este médico?");
        if (esConfirmado) {
            // Si el usuario confirma, ejecutar la lógica de eliminación
            handleDeleteUser(Matricula);
        }
        // Si el usuario no confirma, no hacer nada
    }

    const handleDeleteUser = async (Matricula) => {
        await backend.eliminarMedico(Matricula)
        await loadData()
    }

    return (
        <div className="container mt-5">
            <h4 className="consultaDatos text-center mb-2 display-4">Nuestros Medicos</h4>
            <div className='mb-4 mx-1'>
                <Link className='btn btn-success' to='/medicosRegistro'>Nuevo Medico</Link>
            </div>
            <div className="mb-4">
                <input type="text" 
                className="form-control" 
                placeholder="Filtrar por Matricula" 
                value={filter} 
                onChange={handleFilterChange}
                />
            </div>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">                        
                        <tr>
                            <th className='tablaSucurs' scope="col">Matricula</th>
                            <th className='tablaSucurs' scope="col">Numero de Documento</th>
                            <th className='tablaSucurs' scope="col">Nombre</th>
                            <th className='tablaSucurs' scope="col">Apellido</th>
                            <th className='tablaSucurs' scope="col">Especialidad</th>
                            <th className='m-3 palabritas tablaSucurs' scope="col">Acciones Posibles</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        rows && rows.map((item) => {
                            return (
                                <tr key={item.Matricula}>
                                    <td>{item.Matricula}</td>
                                    <td>{item.NumDoc}</td>
                                    <td>{item.Nombre}</td>
                                    <td>{item.Apellido}</td>
                                    <td>{item.Especialidad}</td>                                    
                                    <td>
                                        <button
                                        onClick={async () => await confirmarYEliminar(item.Matricula)}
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
                                            onClick={() => navigate(`/medicosActualizacion/${item.Matricula}`)}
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
            <div className="text-center mt-3 d-grid gap-2">
                <Link to='/inicio' className='btn btn-primary mx-1 mb-4'>Volver al inicio</Link>
            </div>
        </div>
    );
}

export  {MedicosConsulta};