import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate, useParams } from "react-router-dom"
import backend from "../../services/pacientes.service.js"

export default function PacientesActualizacion() {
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
    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm()
    const { IdPaciente } = useParams()
    const navigate = useNavigate()
    const [errorMessage, setErrorMessage] = useState('');
    useEffect(() => {
        const obtenerPacientes = async () => {
            const data = await backend.obtenerPorId(IdPaciente)

            setValue("IdPaciente", data.IdPaciente)
            setValue("NumDoc", data.NumDoc)
            setValue("Nombre", data.Nombre)
            setValue("Apellido", data.Apellido)
            setValue("Mail", data.Mail)
            setValue("FechaNac", data.FechaNac)
            setValue("Provincia", data.Provincia)
            setValue("Direcc", data.Direcc)
        }
        obtenerPacientes()
    }, [IdPaciente])


    const onSubmit = async (data) => {
        try {
            await backend.actualizarPaciente(IdPaciente, data)
            navigate("/pacientesListado")
        }
        catch (error) {
            console.error(error)
            setErrorMessage("Se insertaron valores incorrectos")
        }
    }

    return (

        <div className='container_app' style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            overflowY: "auto"
        }}>
            {

                <form onSubmit={handleSubmit(onSubmit)} 
                className="mb-3 "
                style={{
                    width: "22rem",
                    maxHeight: "90vh", // Ajusta esto según sea necesario
                    overflowY: "auto", // Permite desplazamiento vertical si el contenido excede la altura del formulario
                    backgroundColor: "#F2F3F4",
                    padding: "40px",
                    borderRadius: "15px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1)"
                }}>
                    <h5 className="m-2 mb-3" style={{textAlign: 'center' }}>Actualizacion de Paciente</h5>
                    {errorMessage && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMessage}</div>}



                    <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" htmlFor="Nombre">Nombre</label>
                        <textarea id="Nombre" className="form-control" {...register("Nombre", {
                            required: 'Este campo es requerido',
                            validate: value => {
                                if (value.length < 2 || value.length > 30) {
                                    return 'La longitud debe ser de 2 a 30 caracteres';
                                }
                                if (!/^[A-Za-z ]+$/.test(value)) {
                                    return 'Solo se permiten caracteres';
                                }
                                return true;
                            }
                        })}></textarea>
                        {errors.Nombre && <span className='text-danger'>{errors.Nombre.message}</span>}
                    </div>

                    <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" htmlFor="Apellido">Apellido</label>
                        <textarea id="Apellido" className="form-control" {...register("Apellido", {
                            required: 'Este campo es requerido',
                            validate: value => {
                                if (value.length < 2 || value.length > 30) {
                                    return 'La longitud debe ser de 2 a 30 caracteres';
                                }
                                if (!/^[A-Za-z ]+$/.test(value)) {
                                    return 'Solo se permiten caracteres';
                                }
                                return true;
                            }
                        })}></textarea>
                        {errors.Apellido && <span className='text-danger'>{errors.Apellido.message}</span>}
                    </div>

                    <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" htmlFor="Mail">Mail</label>
                        <textarea id="Mail" className="form-control" {...register("Mail", {
                            required: 'Este campo es requerido',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Ingrese un mail válido'
                            }
                        })}></textarea>
                        
                        {errors.Mail && <span className='text-danger'>{errors.Mail.message}</span>}
                    </div>

                    <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" htmlFor="Fecha Nacimiento">Fecha Nacimiento </label>
                        <input type="date" id="FechaNac" className="form-control" {...register("FechaNac", { required: 'Este campo es requerido' })} />
                        {errors.FechaNac && <span className='text-danger'>{errors.FechaNac.message}</span>}
                    </div>

                    <div data-mdb-input-init className="form-outline mb-4">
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

                    <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" htmlFor="Direcc">Direccion</label>
                        <textarea id="Direcc" className="form-control" {...register("Direcc", {
                            required: 'Este campo es requerido',
                            minLength: {
                                value: 10,
                                message: 'La dirección debe tener al menos 10 caracteres'
                            },
                            maxLength: {
                                value: 30,
                                message: 'La dirección no puede tener más de 30 caracteres'
                            }
                        })}></textarea>
                        
                        {errors.Direcc && <span className='text-danger'>{errors.Direcc.message}</span>}
                    </div>


                    <div className="form-group text-center mt-3">
                        <button type="submit" className="btn btn-primary mx-1">Actualizar</button>
                        <button type="reset" className="btn btn-secondary mx-1">Limpiar</button>
                    </div>
                    <div className="form-group text-center mt-3">
                        <Link to='/pacientesListado' className='btn btn-primary'>Volver</Link>
                    </div>
                </form>

            }
        </div>
    );
}

export { PacientesActualizacion };