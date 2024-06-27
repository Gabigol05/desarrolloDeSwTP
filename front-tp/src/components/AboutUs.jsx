import React from 'react';
import '../styles/AboutUs.css';
import clinicImagen from '../images/pexels-wendywei-2959588.jpg';
import clinicImagen2 from '../images/pexels-mart-production-7088524.jpg';
import clinicImagen3 from '../images/pexels-gustavo-fring-3985168.jpg';

const AboutUs = () => {
    return (
        <div>
            {/* Sección de texto a la derecha */}
            <div className="container mt-5 ">
                <div className="row" style={{ color: 'white', fontFamily: 'revert-layer', textAlign: 'center' }}>
                    <h1 className='display-4 mb-3 m-3'>¿QUIENES SOMOS?</h1>
                    <div className="col-md-6">
                        <img src={clinicImagen} className="img-fluid rounded" alt="Clinic" />
                    </div>
                    <div className="col-md-6 d-flex align-items-center justify-content-center" style={{ color: 'white', fontFamily: 'revert-layer' }}>
                        <div>
                            <p style={{ fontSize: 'x-large' }}>Somos un grupo de medicos decididos a transformar la salud y la forma en que se relaciona con la tecnologia, haciendo que ambas vayan de la mano y encontrando, juntos, nuevos avances que nos ayuden a mejorar el mundo</p>
                            <p style={{ fontSize: 'x-large' }}>En nuestra clínica, creemos que la tecnología puede y debe ser una aliada en el cuidado de la salud. Desde el uso de dispositivos médicos avanzados hasta la implementación de sistemas de información eficientes, nos esforzamos por crear un entorno donde la tecnología potencie nuestras capacidades y mejore los resultados para nuestros pacientes.</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Sección de texto a la izquierda */}
            <div className="container mt-5">
                <div className="row">
                    <div className="col-md-6 d-flex align-items-center" style={{ color: 'white', fontFamily: 'revert-layer' }}>
                    <p style={{ fontSize: 'x-large' }}>Desde chequeos rutinarios hasta tratamientos especializados, siempre podes contar con nosotros para cuidar de tu salud. Nos esforzamos por ofrecer atención médica de alta calidad y un ambiente acogedor para que te sientas como en casa. Tu salud está en buenas manos con nosotros.</p>
                    </div>
                    <div className="col-md-6">
                        <img src={clinicImagen2} className="img-fluid rounded" alt="Clinic" />
                    </div>
                </div>
            </div>
            {/* Puedes seguir añadiendo más secciones alternando la posición del texto e imagen como prefieras */}
            <div className="container mt-5" style={{ paddingBottom: '60px' }}>
                <div className="row">
                    <div className="col-md-6">
                        <img src={clinicImagen3} className="img-fluid rounded" alt="Clinic" />
                    </div>
                    <div className="col-md-6 d-flex align-items-center" style={{ color: 'white', fontFamily: 'revert-layer' }} >
                        <p style={{ fontSize: 'x-large' }}>En nuestra clínica, estamos dedicados a brindar servicios de salud excepcionales con un toque personal. Nuestro equipo de profesionales médicos experimentados está comprometido con asegurar tu bienestar y comodidad en cada visita. Creemos en un enfoque centrado en el paciente, donde tu salud es nuestra máxima prioridad.</p>
                    </div>
                </div>
                <h1 className='m-5 display-3' style={{ color: 'ButtonHighlight',textAlign: 'center' }}>Gracias por contar con nosotros</h1>
            </div >
        </div >
    );
};

export default AboutUs;