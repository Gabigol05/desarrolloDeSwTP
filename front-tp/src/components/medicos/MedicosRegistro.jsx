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
            <div style={{ textAlign: 'center', marginRight: '20px', marginTop: '20px', fontSize: '24px' }}>
                <h1>Registro de Medicos</h1>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                
                
                <div className="form-group">
                    <label htmlFor="Matricula">Matricula N°:</label>
                    <input type="number" className="form-control" id="Matricula" {...register("Matricula", {
                        required: 'Matricula es requerido',
                        maxLength: {
                            value: 30,
                            message: 'La longitud máxima es de 30 numeros'
                        },
                    })} />
                    {errors.Matricula && <span className='error'>{errors.Matricula.message}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="NumDoc">Numero de Documento:</label>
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
                    {errors.NumDoc && <span className='error'>{errors.NumDoc.message}</span>}
                </div>
                <div className="form-group">
                    <label htmlFor="Nombre"> Nombre :</label>
                    <input type="text" className="form-control" id="Nombre" {...register("Nombre", { required: 'Este campo es requerido', maxLength: { value: 30, message: 'La longitud máxima es de 30 caracteres' }, minLength: { value: 2, message: 'La longitud minima es de 2 caracteres' } })} />
                    {errors.Nombre && <span className='error'>{errors.Nombre.message}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="Apellido"> Apellido :</label>
                    <input type="text" className="form-control" id="Apellido" {...register("Apellido", { required: 'Este campo es requerido', maxLength: { value: 30, message: 'La longitud máxima es de 30 caracteres' }, minLength: { value: 2, message: 'La longitud minima es de 2 caracteres' } })} />
                    {errors.Apellido && <span className='error'>{errors.Apellido.message}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="Especialidad">Especialidad:</label>
                    <select className="form-control" id="Especialidad" {...register("Especialidad", { required: 'Este campo es requerido' })}>
                        {especialidades.map(Especialidad => (
                            <option key={Especialidad.IdEspecialidad} value={Especialidad.IdEspecialidad}>
                                {Especialidad.Nombre}
                            </option>
                        ))}
                    </select>
                    {errors.Especialidad && <span className='error'>{errors.Especialidad.message}</span>}
                </div>

                <div className="form-group text-center mt-3">
                    <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                    <button type="button" className="btn btn-primary mx-1" onClick={() => navigate("/medicosConsulta")}>Volver</button>
                </div>
            </form>
        </div>
    );
}

export { MedicosRegistro};