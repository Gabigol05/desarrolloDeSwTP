import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Link,useNavigate, useParams } from "react-router-dom"
import  backend  from "../../services/tratamientos.service.js"

export default function TratamientosActualizacion() {
    const {register, handleSubmit, formState: { errors }, reset, setValue} = useForm()
    const { IdTratamiento } = useParams()
    const navigate = useNavigate()
    const [errorMessage, setErrorMessage] = useState('');
    useEffect(() => {
        const obtenerTratamiento = async () => {
        const data = await backend.obtenerPorId(IdTratamiento)
        

        setValue("IdTratamiento", data.IdTratamiento)
        setValue("Descripcion", data.Descripcion)
        setValue("Paciente", data.Paciente)
        setValue("Medico", data.Medico)
        }
        obtenerTratamiento()
    }, [IdTratamiento])
       

    const onSubmit = async (data) => {
        try {
        await backend.actualizarTratamiento(IdTratamiento, data)   
        navigate("/tratamientos")}
        catch (error){
            console.error(error)
            console.log(error)
            setErrorMessage("Se insertaron valores incorrectos")
        }
  }

  return (
    
    <div className='container_app' style={{ display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh", 
        overflowY: "auto" }}>
    {
        
            <form onSubmit={handleSubmit(onSubmit)} style={{ 
                width: "22rem", 
        maxHeight: "90vh", // Ajusta esto según sea necesario
        overflowY: "auto", // Permite desplazamiento vertical si el contenido excede la altura del formulario
        backgroundColor: "#F2F3F4", 
        padding: "40px", 
        borderRadius: "15px", 
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1)" 
            }}>
                <h5 className="m-2 mb-3">Actualizacion de Tratamiento</h5>
                {errorMessage && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMessage}</div>}


                <div data-mdb-input-init className="form-outline mb-4">
                    <label htmlFor="Descripcion"> Descripcion:</label>
                    <input type="text" className="form-control" id="Descripcion" {...register("Descripcion", { required: 'Este campo es requerido', maxLength: { value: 150, message: 'La longitud máxima es de 150 caracteres' }, minLength: { value: 10, message: 'La longitud minima es de 10 caracteres' } })} />
                    {errors.Descripcion && <span className='error'>{errors.Descripcion.message}</span>}
                </div>


                <div data-mdb-input-init className="form-outline mb-4">
                    <label htmlFor="Paciente">Id Paciente:</label>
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
                    {errors.Paciente && <span className='error'>{errors.Paciente.message}</span>}
                </div>

                <div data-mdb-input-init className="form-outline mb-4">
                    <label htmlFor="Medico">Matricula Medico:</label>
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
                    {errors.Medico && <span className='error'>{errors.Medico.message}</span>}
                </div>


                <div className="form-group text-center mt-3">
                    <button type="submit" className="btn btn-primary mx-1">Actualizar</button>
                    <button type="reset" className="btn btn-secondary mx-1">Limpiar</button>
                </div>
                <div className="form-group text-center mt-3">
                    <Link to='/tratamientos' className='btn btn-primary'>Volver</Link>
                </div>
            </form>
        
    }
</div>
);
}

export {TratamientosActualizacion};