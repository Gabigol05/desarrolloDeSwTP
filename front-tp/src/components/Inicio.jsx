import React from 'react';
import { Link } from 'react-router-dom';
import clinicImage from '../images/wows.jpg';
import '../styles/Inicio.css';

function Inicio() {
  return (
    <div className="inicio-container container mt-5">
      <h1 style={{textAlign: 'center'}} className='m-3 display-1'>Clínicas Desarrollo Avanzado</h1>
      <div className="text-center">
      </div>
      <div className="row">
        <div className="col-md-6">
          <img src={clinicImage} alt="Clínica" className="img-fluid rounded" />
        </div>
        <div className="col-md-6 d-flex flex-column justify-content-center">
          <h5>En Nombre de nuestro equipo, nos dedicamos a proporcionar atención médica de alta calidad con un enfoque centrado en el paciente.</h5>  
          <h5>Nuestro equipo de médicos y especialistas altamente calificados está comprometido a brindar un cuidado integral y personalizado a todos.</h5>
          <h5>Nuestra misión es promover la salud y el bienestar de nuestra comunidad a través de la excelencia en el cuidado de la salud.</h5>
          
          <p className='graxie'>  
          ¡Gracias por confiar en nosotros para su atención médica!
          </p>
          <Link to="/aboutus" className="btn btn-lg btn-primary mt-3">
            Conoce más sobre nosotros
          </Link>
        </div>
      </div>
      <h3 style={{textAlign: 'center'}} className='h3 m-5 subtitulito' >Bienvenido a la atención médica del futuro</h3>
    </div>
  );
}

export { Inicio };