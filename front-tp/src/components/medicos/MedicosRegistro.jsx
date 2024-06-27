import React from 'react';
import { useForm } from 'react-hook-form';
import servicios from '../../services/medicos.service';
import { useNavigate } from 'react-router-dom';

export default function MedicosRegistro() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const especialidades = [
        { IdEspecialidad: 1, Nombre: 'Pediatría' },
        { IdEspecialidad: 2, Nombre: 'Ginecología' },
        { IdEspecialidad: 3, Nombre: 'Otorrinolaringología' },
        { IdEspecialidad: 4, Nombre: 'Cardiología' },
        { IdEspecialidad: 5, Nombre: 'Oftalmología' },
        { IdEspecialidad: 6, Nombre: 'Psiquiatría' },
        { IdEspecialidad: 7, Nombre: 'Neurología' },
        { IdEspecialidad: 8, Nombre: 'Dermatología' },
        { IdEspecialidad: 9, Nombre: 'Urología' },
        { IdEspecialidad: 10, Nombre: 'Endicronología' }
    ];
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        try {
            const res = await servicios.Grabar(data);
            if (res.status === 200) {
                alert('Registro exitoso');
                reset();
                navigate('/medicosConsulta');
            } else {
                alert('Error al registrar: ' + res.statusText);
            }
        } catch (error) {
            alert('Error al registrar: ' + error.message);
        }
    }

    return (
        <div className='container_app'>
            <div className='text-center mb-4 display-5' style={{ textAlign: 'left', marginRight: '20px', marginTop: '20px',  color: 'white' }}>
                Registro de Medicos
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>

                <div className="form-group mb-3 m-4">
                    <label htmlFor="Matricula" style={{ color: 'white' }}> Matricula Nº :</label>
                    <input type="number" className="form-control" id="Matricula" {...register("Matricula", {
                        required: 'Matricula es requerido',
                        maxLength: {
                            value: 30,
                            message: 'La longitud máxima es de 30 números'
                        },
                    })} />
                    {errors.Matricula && <span className='error' style={{ color: 'white' }}>{errors.Matricula.message}</span>}
                </div>

                <div className="form-group mb-3 m-4">
                    <label htmlFor="NumDoc" style={{ color: 'white' }}> Numero de documento :</label>
                    <input
                        type="text"
                        className="form-control"
                        id="NumDoc"
                        {...register("NumDoc", {
                            required: 'Este campo es requerido',
                            pattern: {
                                value: /^\d+$/,
                                message: 'Solo se permiten números'
                            }
                        })}
                    />
                    {errors.NumDoc && <span className='error' style={{ color: 'white' }}>{errors.NumDoc.message}</span>}
                </div>

                <div className="form-group mb-3 m-4">
                    <label htmlFor="Nombre" style={{ color: 'white' }}> Nombre :</label>
                    <input
                        type="text"
                        className="form-control"
                        id="Nombre"
                        {...register("Nombre", {
                            required: 'Este campo es requerido',
                            validate: value => {
                                if (value.length < 2 || value.length > 30) {
                                    return 'La longitud debe ser de 2 a 30 caracteres';
                                }
                                if (!/^[A-Za-z ]+$/.test(value)) {
                                    return 'Únicamente se permiten caracteres';
                                }
                                return true;
                            }
                        })}
                    />
                    {errors.Nombre && <span className='error' style={{ color: 'white' }}>{errors.Nombre.message}</span>}
                </div>

                <div className="form-group mb-3 m-4">
                    <label htmlFor="Apellido" style={{ color: 'white' }}> Apellido :</label>
                    <input
                        type="text"
                        className="form-control"
                        id="Apellido"
                        {...register("Apellido", {
                            required: 'Este campo es requerido',
                            validate: value => {
                                if (value.length < 2 || value.length > 30) {
                                    return 'La longitud debe ser de 2 a 30 caracteres';
                                }
                                if (!/^[A-Za-z ]+$/.test(value)) {
                                    return 'Únicamente se permiten caracteres';
                                }
                                return true;
                            }
                        })}
                    />
                    {errors.Apellido && <span className='error' style={{ color: 'white' }}>{errors.Apellido.message}</span>}
                </div>

                <div className="form-group mb-3 m-4">
                    <label htmlFor="Especialidad" style={{ color: 'white' }}> Especialidad :</label>
                    <select className="form-control" id="Especialidad" {...register("Especialidad", { required: 'Este campo es requerido' })}>
                        {especialidades.map(Especialidad => (
                            <option key={Especialidad.IdEspecialidad} value={Especialidad.IdEspecialidad}>
                                {Especialidad.Nombre}
                            </option>
                        ))}
                    </select>
                    {errors.Especialidad && <span className='error' style={{ color: 'white' }}>{errors.Especialidad.message}</span>}
                </div>

                <div className="form-group text-center mt-3">
                    <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                    <button type="button" className="btn btn-primary mx-1" onClick={() => navigate("/medicosConsulta")}>Volver</button>
                </div>
            </form>
        </div>
    );
}

export { MedicosRegistro };