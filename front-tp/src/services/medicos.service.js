//pacientes.service.js
import axios from 'axios'
const URL = 'http://localhost:4000/api/medicos'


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

async function Grabar(medicos){

    try {
        const res = await axios.post(URL, medicos,{
            headers: {'Content-Type':  'application/json' }
        });
        return res;
    } catch (error) {
        console.error(error);
        return error;
    }
}

const obtenerPorMatricula = async (Matricula) => {
    const response = await axios.get(`${URL}/${Matricula}`);
    return response.data;
};

const actualizarMedico = async (Matricula, Medico) => {
    const response = await axios.put(`${URL}/${Matricula}`, Medico);
    return response.data;
};

const eliminarMedico = async (id) => {
    const response = await axios.delete(`${URL}/${id}`);
    return response.data;
};

export default {Buscar, Grabar, obtenerPorMatricula, actualizarMedico, eliminarMedico}