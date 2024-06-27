import React from 'react';
import '../styles/AboutUs.css';
import clinicImage2 from '../images/clinica.jpeg';
import clinicImagen from '../images/pexels-wendywei-2959588.jpg';
import clinicImage3 from '../images/wows.jpg';

const AboutUs = () => {
    return (
        <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={clinicImagen} className="d-block w-100" alt="Clinic" />
                </div>
                <div className="carousel-item">
                    <img src={clinicImage2} className="d-block w-100" alt="Clinic 2" />
                </div>
                <div className="carousel-item">
                    <img src={clinicImage3} className="d-block w-100" alt="Clinic 3" />
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default AboutUs;