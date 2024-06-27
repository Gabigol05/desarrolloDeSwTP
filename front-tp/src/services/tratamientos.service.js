//pacientes.service.js
import axios from 'axios'
const URL = 'http://localhost:4000/api/tratamientos'


async function Buscar() {
    try {
        const response = await axios.get(URL);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error('Error al realizar la petición:', error);
        throw error; 
    }
}

async function Grabar(tratamiento){

    try {
        const res = await axios.post(`${URL}/`, tratamiento,{
            headers: {'Content-Type':  'application/json' }
        });
        return res;
    } catch (error) {
        console.error(error);
        return error;
    }
}

const obtenerPorId = async (id) => {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
};



const actualizarTratamiento  = async (id, tratamiento) => {
    try {
        const response = await axios.put(`${URL}/${id}`, tratamiento);
        return response.data;
    } catch (error) {
        console.error(error);
        console.log(error);
        return error;
    }
    // const response = await axios.put(`${URL}/${id}`, tratamiento);
    // return response.data;
};

const eliminarTratamiento = async (id) => {
    const response = await axios.delete(`${URL}/${id}`);
    return response.data;
};

export default {Buscar, Grabar, obtenerPorId, actualizarTratamiento, eliminarTratamiento}