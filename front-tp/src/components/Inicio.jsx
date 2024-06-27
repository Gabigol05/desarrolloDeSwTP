import React from 'react';
import { Link } from 'react-router-dom';
import clinicImage from '../images/wows.jpg';

function Inicio() {
  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1>Clínicas Desarrollo Avanzado</h1>
        <p>Bienvenido a la atención médica del futuro</p>
      </div>
      <div className="row">
        <div className="col-md-6">
          <img src={clinicImage} alt="Clínica" className="img-fluid rounded" />
        </div>
        <div className="col-md-6 d-flex flex-column justify-content-center">
          <p>
            En nuestras clínicas, ofrecemos servicios de salud con la más alta tecnología y el mejor equipo de profesionales.
          </p>
          <Link to="/" className="btn btn-lg btn-primary mt-3">
            Conoce más
          </Link>
        </div>
      </div>
    </div>
  );
}

export { Inicio };