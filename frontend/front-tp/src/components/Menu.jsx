import React from 'react';
import '../styles/Menu.css'; // Asegúrate de que la ruta sea correcta

const Menu = () => {
    return (
        <nav className="menu-container"> {/* Añade la clase al elemento <nav> */}
            <ul>
                <li><a href="#">Inicio</a></li>
                <li><a href="#">Acerca de</a></li>
                <li><a href="#">Servicios</a></li>
                <li><a href="#">Contacto</a></li>
            </ul>
        </nav>
    );
}

export default Menu;