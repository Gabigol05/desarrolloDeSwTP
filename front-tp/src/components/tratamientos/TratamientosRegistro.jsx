import React from 'react';
import { useForm } from 'react-hook-form';
import servicios from '../../services/tratamientos.service';
import { useNavigate } from 'react-router-dom';
// import servicios from '../../services/tratamientos.service';

export default function TratamientosRegistro() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const navigate = useNavigate();
    const onSubmit = async (data) => {

        try {
            const res = await servicios.Grabar(data);
            if (res.status === 200) {
                alert('Registro exitoso');
                reset();
                navigate('/tratamientos');
            } else {
                alert('Error al registrar: medico o paciente no existe '); //+ res.error);
            }
        } catch (error) {
            alert('Error al registrar: ' + error);
        }
    }

    return (
        <div className='container_app'>
            <div className='text-center mb-2 display-5' style={{ textAlign: 'left', marginRight: '20px', marginTop: '20px',color: 'white' }}>
                Registro de Tratamientos
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                

            <div className="form-group mb-3 m-4">
                <label htmlFor="Descripcion" style={{ color: 'white' }}> Descripcion :</label>
                    <input type="text" className="form-control" id="Descripcion" {...register("Descripcion", { required: 'Este campo es requerido', maxLength: { value: 150, message: 'La longitud máxima es de 150 caracteres' }, minLength: { value: 10, message: 'La longitud minima es de 10 caracteres' } })} />
                    {errors.Descripcion && <span style={{ color: 'white' }} className='error'>{errors.Descripcion.message}</span>}
                </div>


                <div className="form-group mb-3 m-4">
                    <label htmlFor="Paciente" style={{ color: 'white' }}> Paciente :</label>
                    <input
                        type="number"
                        className="form-control"
                        id="Paciente"
                        {...register("Paciente", {
                            required: 'Este campo es requerido',
                            pattern: {
                                value: /^\d+$/,
                                message: 'Solo se permiten números'
                            }
                        })}
                    />
                    {errors.Paciente && <span style={{ color: 'white' }} className='error'>{errors.Paciente.message}</span>}
                </div>

                <div className="form-group mb-3 m-4">
                    <label htmlFor="Medico" style={{ color: 'white' }}> Medico :</label>
                    <input
                        type="number"
                        className="form-control"
                        id="Medico"
                        {...register("Medico", {
                            required: 'Este campo es requerido',
                            pattern: {
                                value: /^\d+$/,
                                message: 'Solo se permiten números'
                            }
                        })}
                    />
                    {errors.Medico && <span style={{ color: 'white' }} className='error'>{errors.Medico.message}</span>}
                </div>

                <div className="form-group text-center mt-3">
                    <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                    <button type="button" className="btn btn-primary mx-1" onClick={() => navigate("/tratamientos")}>Volver</button>
                </div>
            </form>
        </div>
    );
}

export { TratamientosRegistro};