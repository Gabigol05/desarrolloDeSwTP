import axios from 'axios';
const apiUrl = 'http://localhost:4000/api/sucursales';

const sucursalesService = {
 obtenerSucursales: async () => {
    try {
        const response = await axios.get(apiUrl);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error('Error al obtener sucursales', error);
        return error;
    }
},

 crearSucursal: async (sucursal)=> {
    try {
        const response = await axios.post(`${apiUrl}/`, sucursal, {
            headers: { 'Content-Type': 'application/json'}
        });
        return response.data;
    } catch (error) {
        console.error('Error al crear sucursal', error);
        return error;
    }
}
};

/*const obtenerPorId = async (id) => {
    const response = await axios.get(`${apiUrl}/api/sucursales/${id}`);
    return response.data;
};

 obtenerPorNombre = async (nombre) => {
    const response = await axios.get(${apiUrl}/obtenerPorNombre/${nombre});
    return response.data;
}*/ //no se si buscamos por nombre de sucursal

/*const crearSucursal = async (Sucursal) => {
    const response = await axios.post(`${apiUrl}/api/sucursales/`, Sucursal);
    return response.data;
};

const actualizarSucursal = async (id, sucursal) => {
    const response = await axios.put(`${apiUrl}/api/sucursales/${id}`, sucursal);
    return response.data;
};

const eliminarSucursal = async (id) => {
    const response = await axios.delete(`${apiUrl}/api/sucursales/${id}`);
    return response.data;
};*/

//export default { obtenerSucursales, crearSucursal }
export default sucursalesService;