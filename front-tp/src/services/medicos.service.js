import axios from 'axios';
const apiUrl = 'http://localhost:4000/api/medicos';

const obtenerMedicos = async () => {
    const response = await axios.get(`${apiUrl}/obtenerMedicos`);
    return response.data;
};

const obtenerMedicoPorId = async (matricula) => {
    const response = await axios.get(`${apiUrl}/obtenerMedicoPorId/${matricula}`);
    return response.data;
};

const obtenerMedicoPorNombre = async (nombre) => {
    const response = await axios.get(`${apiUrl}/obtenerMedicoPorNombre/${nombre}`);
    return response.data;
};

const crearMedico = async (medico) => {
    const response = await axios.post(`${apiUrl}/crearMedico`, medico);
    return response.data;
};

const actualizarMedico = async (matricula, medico) => {
    const response = await axios.put(`${apiUrl}/actualizarMedico/${matricula}`, medico);
    return response.data;
};

const eliminarMedico = async (matricula) => {
    const response = await axios.delete(`${apiUrl}/eliminarMedico/${matricula}`);
    return response.data;
};

export default { obtenerMedicos,obtenerMedicoPorId ,obtenerMedicoPorNombre , crearMedico, actualizarMedico, eliminarMedico };
