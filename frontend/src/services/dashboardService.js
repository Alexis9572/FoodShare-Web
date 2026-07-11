import api from "./api";

export async function
obtenerDashboard(){

    const response =
        await api.get(
            "/dashboard"
        );

    return response.data;
}