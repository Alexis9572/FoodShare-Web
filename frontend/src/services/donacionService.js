import api from "./api";

export const obtenerDonaciones = async () => {

    const response = await api.get("/donaciones");

    return response.data;

};

export const guardarDonacion = async (donacion) => {

    const response = await api.post("/donaciones", donacion);

    return response.data;

};

export const actualizarDonacion = async (id, donacion) => {

    const response = await api.put(`/donaciones/${id}`, donacion);

    return response.data;

};

export const eliminarDonacion = async (id) => {

    await api.delete(`/donaciones/${id}`);

};
export const obtenerDonacionPorId = async (id) => {

    const response = await api.get(`/donaciones/${id}`);

    return response.data;

};
export async function
obtenerMisDonaciones(id){

    const response =
        await api.get(
            `/donaciones/usuario/${id}`
        );

    return response.data;
}