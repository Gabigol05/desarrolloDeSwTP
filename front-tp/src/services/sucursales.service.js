import axios from 'axios';
const apiUrl = 'http://localhost:4000/';

const obtenerSucursales = async () => {
    const response = await axios.get(`${apiUrl}/api/sucursales`);
    return response.data;
};

const obtenerPorId = async (id) => {
    const response = await axios.get(`${apiUrl}/api/sucursales/${id}`);
    return response.data;
};

/*const obtenerPorNombre = async (nombre) => {
    const response = await axios.get(${apiUrl}/obtenerPorNombre/${nombre});
    return response.data;
}*/ //no se si buscamos por nombre de sucursal

const crearSucursal = async (Sucursal) => {
    const response = await axios.post(`${apiUrl}/api/sucursales/`, Sucursal);
    return response.data;
};

const actualizarSucursal = async (id, Sucursal) => {
    const response = await axios.put(`${apiUrl}/api/sucursales/${id}`, Sucursal);
    return response.data;
};

const eliminarSucursal = async (id) => {
    const response = await axios.delete(`${apiUrl}/api/sucursales/${id}`);
    return response.data;
};

export default { obtenerSucursales, obtenerPorId, crearSucursal, actualizarSucursal, eliminarSucursal };