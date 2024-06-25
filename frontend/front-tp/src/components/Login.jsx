import React from 'react';
import '../styles/Login.css'; 

const Login = () => {
    return (
        <body className="login-body">
            <div className="login-container">
                <h1>Bienvenidos al login de la clínica</h1>
                <form className="login-form">
                    <div className="form-group">
                        <label htmlFor="user">Usuario</label>
                        <input id="user" type="text" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input id="password" type="password" />
                    </div>
                    <button type="submit">Ingresar</button>
                </form>
            </div>
        </body>
    );
};

export default Login;