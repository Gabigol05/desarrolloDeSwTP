import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate, useParams } from "react-router-dom"
import backend from "../../services/medicos.service.js"

export default function MedicosActualizacion() {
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
        { IdEspecialidad: 10, Nombre: 'Endocrinología' }
    ];
    const { register, handleSubmit, formState: { errors }, setValue } = useForm()
    const { Matricula } = useParams()
    const navigate = useNavigate()
    const [errorMessage, setErrorMessage] = useState('');
    useEffect(() => {
        const obtenerMedicos = async () => {
            const data = await backend.obtenerPorMatricula(Matricula);
            setValue("Matricula", data.Matricula);
            setValue("NumDoc", data.NumDoc);
            setValue("Nombre", data.Nombre);
            setValue("Apellido", data.Apellido);
            setValue("Especialidad", data.Especialidad);
        };
        obtenerMedicos();
    }, [Matricula]);

    const onSubmit = async (data) => {
        console.log(data)
        try {
            await backend.actualizarMedico(Matricula, data)
            navigate("/medicosConsulta")
        } catch (error) {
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
                    <h5 className="m-2 mb-3" style={{textAlign: 'center' }}>Actualización de Médico</h5>
                    {errorMessage && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMessage}</div>}

                    {/* <div className="form-outline mb-4">
                        <label className="form-label" htmlFor="Matricula">Matrícula</label>
                        <input placeholder="CAMPO NO MODIFICABLE" id="Matricula" className="form-control" type="text" {...register("Matricula")} readOnly />
                    </div>

                    <div className="form-outline mb-4">
                        <label className="form-label" htmlFor="NumDoc">Número de Documento (no editable)</label>
                        <input type='number' id="NumDoc" className="form-control" {...register("NumDoc")} />
                    </div> */}

                    <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="Nombre">Nombre</label>
                        <textarea id="Nombre" className="form-control" {...register("Nombre", { required: 'Este campo es requerido' })}></textarea>
                        {errors.Nombre && <span className='text-danger'>{errors.Nombre.message}</span>}
                    </div>

                    <div className="form-outline mb-4">
                        <label className="form-label" htmlFor="Apellido">Apellido</label>
                        <textarea id="Apellido" className="form-control" {...register("Apellido", { required: 'Este campo es requerido' })}></textarea>
                        {errors.Apellido && <span className='text-danger'>{errors.Apellido.message}</span>}
                    </div>

                    <div className="form-outline mb-4">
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
                        <button type="submit" className="btn btn-primary mx-1">Actualizar</button>
                        <button type="reset" className="btn btn-secondary mx-1">Limpiar</button>
                    </div>
                    <div className="form-group text-center mt-3">
                        <Link to='/medicosConsulta' className='btn btn-primary'>Volver</Link>
                    </div>
                </form>

            }
        </div>
    );
}

export { MedicosActualizacion };