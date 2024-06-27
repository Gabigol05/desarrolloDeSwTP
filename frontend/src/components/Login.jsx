import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Importa los estilos CSS de Bootstrap

const Login = () => {
  return (
    <div className="container-fluid d-flex justify-content-center align-items-center vh-100">
      <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8 col-11">
        <form className="p-4 border rounded shadow">
          <h1 className="h3 mb-3 fw-normal text-center">Inicio de sesión</h1>

          <div className="form-floating mb-3">
            <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
            <label htmlFor="floatingInput">Correo electrónico</label>
          </div>

          <div className="form-floating mb-3">
            <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
            <label htmlFor="floatingPassword">Contraseña</label>
          </div>

          <button className="w-100 btn btn-lg btn-primary" type="submit">Iniciar sesión</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
