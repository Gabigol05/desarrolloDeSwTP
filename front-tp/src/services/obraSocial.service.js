import axios from 'axios';
const URL = 'http://localhost:4000/api/obraSocial';


async function BuscarObraSocial() {
    try {
        const response = await axios.get(URL);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error('Error al realizar la petición:', error);
        throw error; 
    }
} 

export default {BuscarObraSocial};