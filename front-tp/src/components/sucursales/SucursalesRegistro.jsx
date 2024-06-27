import React from 'react';
import { useForm } from 'react-hook-form';
import servicios from '../../services/sucursales.service';
import { useNavigate } from 'react-router-dom';

export default function SucursalesRegistro() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const provincias = [
        { IdProvincia: 1, Nombre: 'Córdoba' },
        { IdProvincia: 2, Nombre: 'Santa Fe' },
        { IdProvincia: 3, Nombre: 'Tucuman' },
        { IdProvincia: 4, Nombre: 'San Juan' },
        { IdProvincia: 5, Nombre: 'Buenos Aires' },
        { IdProvincia: 6, Nombre: 'Salta' },
        { IdProvincia: 7, Nombre: 'La Pampa' },
        { IdProvincia: 8, Nombre: 'San Luis' },
        { IdProvincia: 9, Nombre: 'Chaco' },
        { IdProvincia: 10, Nombre: 'Misiones' }
    ];
    const navigate = useNavigate();
    const onSubmit = async (data) => {



        try {
            const res = await servicios.Grabar(data);
            if (res.status === 200) {
                alert('Registro exitoso');
                reset();
                navigate('/sucursalesListado');
            } else {
                alert('Error al registrar: ' + res.statusText);
            }
        } catch (error) {
            alert('Error al registrar: ' + error.message);
        }
    }

    return (
        <div className='container_app'>
            <div style={{ textAlign: 'left', marginRight: '20px', marginTop: '20px', fontSize: '24px' }}>
                Registro de Pacientes
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                

                <div className="form-group">
                    <label htmlFor="Nombre"> Nombre :</label>
                    <input type="text" className="form-control" id="Nombre" {...register("Nombre", { required: 'Este campo es requerido', maxLength: { value: 30, message: 'La longitud máxima es de 30 caracteres' }, minLength: { value: 10, message: 'La longitud minima es de 2 caracteres' } })} />
                    {errors.Nombre && <span className='error'>{errors.Nombre.message}</span>}
                </div>

{/* 
                <div className="form-group">
                    <label htmlFor="Provincia">Provincia:</label>
                    <input
                        type="text"
                        className="form-control"
                        id="Provincia"
                        {...register("Provincia", {
                            required: 'Este campo es requerido',
                            pattern: {
                                value: /^\d+$/,
                                message: 'Solo se permiten números'
                            }
                        })}
                    />
                    {errors.Provincia && <span className='error'>{errors.Provincia.message}</span>}
                </div> */}

                <div className="form-group">
                    <label htmlFor="Provincia">Provincia:</label>
                    <select className="form-control" id="Provincia" {...register("Provincia", { required: 'Este campo es requerido' })}>
                        {provincias.map(Provincia => (
                            <option key={Provincia.IdProvincia} value={Provincia.IdProvincia}>
                                {Provincia.Nombre}
                            </option>
                        ))}
                    </select>
                    {errors.Provincia && <span className='error'>{errors.Provincia.message}</span>}
                </div>


                <div className="form-group">
                    <label htmlFor="Direcc"> Direccion :</label>
                    <input type="text" className="form-control" id="Direcc" {...register("Direcc", { required: 'Este campo es requerido', maxLength: { value: 50, message: 'La longitud máxima es de 50 caracteres' }, minLength: { value: 10, message: 'La longitud minima es de 10 caracteres' } })} />
                    {errors.Direcc && <span className='error'>{errors.Direcc.message}</span>}
                </div>

                <div className="form-group text-center mt-3">
                    <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                    <button type="button" className="btn btn-primary mx-1" onClick={() => navigate("/sucursalesListado")}>Volver</button>
                </div>
            </form>
        </div>
    );
}

export { SucursalesRegistro };