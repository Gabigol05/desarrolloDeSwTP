import axios from 'axios';
const URL = 'http://localhost:4000/api/especialidades';


async function BuscarEspecialidades() {
    try {
        const response = await axios.get(URL);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error('Error al realizar la petición:', error);
        throw error; 
    }
} 

export default {BuscarEspecialidades};