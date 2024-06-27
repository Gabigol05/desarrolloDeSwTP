//pacientes.service.js
import axios from 'axios'
const URL = 'http://localhost:4000/api/pacientes'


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

async function Grabar(paciente){

    try {
        const res = await axios.post(URL, paciente,{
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



const actualizarPaciente = async (id, Paciente) => {
    const response = await axios.put(`${URL}/${id}`, Paciente);
    return response.data;
};

const eliminarPaciente = async (id) => {
    const response = await axios.delete(`${URL}/${id}`);
    return response.data;
};

export default {Buscar, Grabar, obtenerPorId, actualizarPaciente, eliminarPaciente}