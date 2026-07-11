import api from "./api";

export async function obtenerSolicitudes() {

    const response =
        await api.get("/solicitudes");

    return response.data;
}

export async function guardarSolicitud(datos) {

    const response =
        await api.post(
            "/solicitudes",
            datos
        );

    return response.data;
}

export async function obtenerSolicitudesRecibidas(
    id
) {

    const response =
        await api.get(
            `/solicitudes/donante/${id}`
        );

    return response.data;
}

export async function aceptarSolicitud(id) {

    const response =
        await api.put(
            `/solicitudes/${id}/aceptar`
        );

    return response.data;
}

export async function rechazarSolicitud(id) {

    const response =
        await api.put(
            `/solicitudes/${id}/rechazar`
        );

    return response.data;
}
export async function obtenerMisSolicitudes(id){

    const response =
        await api.get(
            `/solicitudes/usuario/${id}`
        );

    return response.data;
}

export async function cancelarSolicitud(id){

    await api.delete(
        `/solicitudes/${id}`
    );

}

export async function existeSolicitud(
    usuarioId,
    donacionId
){

    const response =
        await api.get(

            `/solicitudes/existe?usuarioId=${usuarioId}&donacionId=${donacionId}`

        );

    return response.data;

}
export async function marcarEntrega(id){

    const response =
        await api.put(
            `/solicitudes/${id}/marcar-entrega`
        );

    return response.data;

}
export async function confirmarRecepcion(id){

    const response =
        await api.put(
            `/solicitudes/${id}/confirmar-recepcion`
        );

    return response.data;

}