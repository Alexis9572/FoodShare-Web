import api from "./api";

export const obtenerCategorias = async () => {

    const response = await api.get("/categorias");

    return response.data;

};