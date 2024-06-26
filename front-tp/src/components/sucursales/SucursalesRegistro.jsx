
import React from 'react';
import { useForm } from 'react-hook-form';
import servicios from '../../services/sucursales.service.js';
import { useNavigate } from 'react-router-dom';

export default function SucursalesRegistro() {
    const { register, handleSubmit, formState: { errors, touchedFields}, reset } = useForm();
    const navigate = useNavigate();
    const onSubmit = async (sucursal) => {
        try {
            const res = await servicios.crearSucursal(sucursal);
            console.log(res)
            if (res.status === 200) {
                alert('Registro exitoso');
                reset();
                navigate('/sucursaleslistado');
            } else {
                alert('Error al registrar: ' + res.statusText);
            }
        } catch (error) {
            alert('Error al registrar: ' + error.message);
        }
    }

    return (
        <div className='container_app'>
            <form onSubmit={handleSubmit(onSubmit)}>
          <h5>REGISTRO DE SUCURSALES</h5>

        {/* campo nombre */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Nombre">
                Nombre<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Nombre", {
                  required: { value: true, message: "Nombre es requerido" },
                  minLength: {
                    value: 10,
                    message: "Nombre debe tener al menos 10 caracteres",
                  },
                  maxLength: {
                    value: 50,
                    message: "Nombre debe tener como máximo 50 caracteres",
                  },
                })}
                autoFocus
                className={
                  "form-control " + (errors?.Nombre ? "is-invalid" : "")
                }
              />
              {errors?.Nombre && touchedFields.Nombre && (
                <div className="invalid-feedback">
                  {errors?.Nombre?.message}
                </div>
              )}
            </div>
          </div>
                
                
          {/* campo provincia */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Provincia">
                Provincia<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="number"
                {...register("Provincia", {
                  required: { value: true, message: "Provincia es requerida" },
                })}
                className={
                  "form-control " + (errors?.Provincia ? "is-invalid" : "")
                }
              />
              <div className="invalid-feedback">{errors?.Provincia?.message}</div>
            </div>
          </div>

               {/* campo direccion */}
               <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Direcc">
                Dirección<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Direcc", {
                  required: { value: true, message: "Direccion es requerida" },
                  minLength: {
                    value: 10,
                    message: "Direccion debe tener al menos 10 caracteres",
                  },
                  maxLength: {
                    value: 50,
                    message: "Direccion debe tener como máximo 50 caracteres",
                  },
                })}
                autoFocus
                className={
                  "form-control " + (errors?.Direcc ? "is-invalid" : "")
                }
              />
              {errors?.Direcc && touchedFields.Direcc && (
                <div className="invalid-feedback">
                  {errors?.Direcc?.message}
                </div>
              )}
            </div>
          </div>

                <div className="form-group text-center mt-3">
                    <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                    <button type="button" className="btn btn-primary mx-1" onClick={() => navigate("/sucursales")}>Volver</button>
                </div>
            </form>
        </div>
    );
}

export { SucursalesRegistro };