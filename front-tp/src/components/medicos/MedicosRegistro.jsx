import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import backend from '../../services/medicos.service.js';

export default function MedicosRegistro() {
    const [action, setAction] = useState('R');
    const [rows, setRows] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            const res = await backend.crearMedico(data);
            console.log(res);
            if (res) {
                navigate('/consultarArbitros');
            }
        } catch (error) {
            console.error(error);
            setErrorMessage("Se insertartó una matricula incorrecta, por favor verifique que sean válidas a través de consultas.");
        }
    };

   const loadData = async () => {
        const res = await backend.obtenerMedicos();
        if (res) {
            setRows(res);
        }
    };

    return (
        <div className='container_app' style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
            {
                action === 'R' && (
                    <form onSubmit={handleSubmit(onSubmit)} style={{ 
                        width: "22rem", 
                        backgroundColor: "#F2F3F4", 
                        padding: "30px", 
                        borderRadius: "15px", 
                        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1)" 
                    }}>
                        <h5>Registro de Medico</h5>
                        {errorMessage && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMessage}</div>}
                        <div data-mdb-input-init className="form-outline mb-4">
                            <input type="number" id="numerodedocumento" className="form-control" {...register("numero-documento", { required: 'Este campo es requerido' })} />
                            <label className="form-label" htmlFor="numero-documento">Numero de Documento</label>
                            {errors.NumDoc && <span className='text-danger'>{errors.NumDoc.message}</span>}
                        </div>
                        <div data-mdb-input-init className="form-outline mb-4">
                            <input type="text" id="nombre" className="form-control" {...register("nombre", { required: 'Este campo es requerido' })} />
                            <label className="form-label" htmlFor="nombre">Nombre</label>
                            {errors.nombre && <span className='text-danger'>{errors.nombre.message}</span>}
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                            <input type="text" id="apellido" className="form-control" {...register("apellido", { required: 'Este campo es requerido' })} />
                            <label className="form-label" htmlFor="apellido">Apellido</label>
                            {errors.apellido && <span className='text-danger'>{errors.apellido.message}</span>}
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                            <input type="text" id="especialidad" className="form-control" {...register("especialidad", { required: 'Este campo es requerido' })} />
                            <label className="form-label" htmlFor="especialidad">Especialidad</label>
                            {errors.Especialidad && <span className='text-danger'>{errors.Especialidad.message}</span>}
                        </div>

                        <div className="form-group text-center mt-3">
                            <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                            <button type="reset" className="btn btn-secondary mx-1">Limpiar</button>
                        </div>
                        <div className="form-group text-center mt-3">
                            <Link to='/consultarArbitros' className='btn btn-primary'>Volver a la tabla</Link>
                        </div>
                    </form>
                )
            }
        </div>
    );
}
