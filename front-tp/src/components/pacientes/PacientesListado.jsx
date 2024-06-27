import React, { useState, useEffect } from 'react';
import backend from '../../services/pacientes.service.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';

export default function PacientesListado() {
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
                    let resultado = await backend.obtenerPorId(filter);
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

    function confirmarYEliminar(idPaciente) {
        // Paso 1: Mostrar un cuadro de diálogo de confirmación
        const esConfirmado = window.confirm("¿Estás seguro de que deseas eliminar este paciente?");
        if (esConfirmado) {
            // Si el usuario confirma, ejecutar la lógica de eliminación
            handleDeleteUser(idPaciente);
        }
        // Si el usuario no confirma, no hacer nada
    }

    const handleDeleteUser = async (IdPaciente) => {
        await backend.eliminarPaciente(IdPaciente)
        await loadData()
    }

    return (
        <div className="container mt-5">
            <h4 className="consultaDatos text-center mb-2 display-4">Lista de Pacientes</h4>
            <div className='mb-4 mx-1'>
                <Link className='btn btn-success' to='/registrarPaciente'>Nuevo Paciente</Link>
            </div>
            <div className="mb-4">
                <input type="text" 
                className="form-control" 
                placeholder="Filtrar por Id" 
                value={filter} 
                onChange={handleFilterChange}
                />
            </div>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">                        
                        <tr>
                            <th className='tablaSucurs' scope="col">DNI</th>
                            <th className='tablaSucurs' scope="col">Nombre</th>
                            <th className='tablaSucurs' scope="col">Apellido</th>
                            <th className='tablaSucurs' scope="col">Mail</th>
                            <th className='tablaSucurs' scope="col">Fecha Nacimiento</th>
                            <th className='tablaSucurs' scope="col">Provincia</th>
                            <th className='tablaSucurs' scope="col">Direccion</th>
                            <th className='m-3 palabritas tablaSucurs'scope="col">Acciones Posibles</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        rows && rows.map((item) => {
                            return (
                                <tr key={item.IdPaciente}>
                                    <td>{item.NumDoc}</td>
                                    <td>{item.Nombre}</td>
                                    <td>{item.Apellido}</td>
                                    <td>{item.Mail}</td>
                                    <td>{item.FechaNac}</td>
                                    <td>{item.Provincia}</td>
                                    <td>{item.Direcc}</td>
                                    <td>
                                        <button
                                        onClick={async () => await confirmarYEliminar(item.IdPaciente)}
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
                                            onClick={() => navigate(`/actualizarPaciente/${item.IdPaciente}`)}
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
            <div className="text-center mt-3 d-grid gap-2" style={{ paddingBottom: '30px' }}>
                <Link to='/inicio' className='btn btn-primary mx-1 mb-4'>Volver al inicio</Link>
            </div>
        </div>
    );
}

export  {PacientesListado};