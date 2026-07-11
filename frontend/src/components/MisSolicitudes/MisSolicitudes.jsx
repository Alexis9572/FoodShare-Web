import { useEffect, useState } from "react";

import {
    obtenerMisSolicitudes,
    cancelarSolicitud,
    confirmarRecepcion
}
from "../../services/solicitudService";

function MisSolicitudes() {

    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );

    const [solicitudes, setSolicitudes] =
        useState([]);

    const [mensaje, setMensaje] =
        useState("");

    useEffect(() => {

        cargar();

    }, []);

    async function cargar() {

        try {

            const data =
                await obtenerMisSolicitudes(
                    usuario.id
                );

            setSolicitudes(data);

        } catch (error) {

            console.log(error);

        }

    }

    async function cancelar(id) {

        const confirmar =
            window.confirm(
                "¿Cancelar solicitud?"
            );

        if (!confirmar) return;

        await cancelarSolicitud(id);

        await cargar();
    }

async function confirmar(id){

    try{

        await confirmarRecepcion(id);

        setMensaje(
            "Recepción confirmada correctamente."
        );

        setTimeout(async ()=>{

            await cargar();

        },300);

    }catch(error){

        console.log(error);

    }

}
    return (

        <div
            className="container"
            style={{
                marginTop: "120px",
                marginBottom: "80px"
            }}
        >

            <h2 className="fw-bold mb-5">

                <i className="bi bi-envelope-check me-2"></i>

                Mis Solicitudes

            </h2>

            {
                mensaje && (

                    <div className="alert alert-success mb-4">

                        {mensaje}

                    </div>

                )
            }

            {

                solicitudes.map((s) => (

                    <div
                        key={s.id}
                        className="card shadow-sm border-0 mb-4"
                        style={{
                            borderRadius: "20px"
                        }}
                    >

                        <div className="card-body p-4">

                            <h4 className="fw-bold">

                                {s.donacion?.titulo}

                            </h4>

                            <p>

                                Estado solicitud:

                                <span
                                    className={`badge ms-2 px-3 py-2
                                    ${
                                        s.estado === "PENDIENTE"
                                            ? "bg-warning text-dark"
                                            : s.estado === "ACEPTADA"
                                            ? "bg-success"
                                            : s.estado === "CONFIRMADA"
                                            ? "bg-dark"
                                            : "bg-danger"
                                    }`}
                                >

                                    {s.estado}

                                </span>

                            </p>

                            <p>

                                Estado donación:

                                <strong>

                                    {" "}

                                    {s.donacion?.estado}

                                </strong>

                            </p>

                            <p>

                                Fecha:

                                {" "}

                                {
                                    s.fechaSolicitud
                                        ?.substring(0, 10)
                                }

                            </p>

                            {
                                s.estado === "PENDIENTE"
                                && (

                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            cancelar(s.id)
                                        }
                                    >

                                        <i className="bi bi-x-circle me-2"></i>

                                        Cancelar solicitud

                                    </button>

                                )
                            }

                                {
                                    s.estado === "ACEPTADA"
                                    &&
                                    s.donacion?.estado === "EN_ENTREGA"
                                    && (

                                    <button
                                        className="btn btn-dark mt-3"
                                        onClick={() =>
                                            confirmar(s.id)
                                        }
                                    >

                                        <i className="bi bi-check2-circle me-2"></i>

                                        Confirmar recepción

                                    </button>

                                )
                            }

{
    s.estado === "CONFIRMADA"
    &&

    <div
        className="
        alert
        alert-success
        mt-3
        mb-0
        text-center
        animate__animated
        animate__fadeIn
        "
    >

        <i className="bi bi-check-circle-fill me-2"></i>

        Donación recibida correctamente.

    </div>
}

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default MisSolicitudes;