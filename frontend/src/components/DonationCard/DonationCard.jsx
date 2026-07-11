import "./DonationCard.css";
import { useEffect, useState } from "react";

import {
    guardarSolicitud,
    existeSolicitud
} from "../../services/solicitudService";

function DonationCard({ donacion }) {

    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );

    const [yaSolicito,
        setYaSolicito] =
        useState(false);

    useEffect(() => {

        verificarSolicitud();

    }, []);

    async function verificarSolicitud() {

        try {

            if (
                usuario?.rol ===
                "ORGANIZACION"
            ) {

                const existe =
                    await existeSolicitud(

                        usuario.id,

                        donacion.id

                    );

                setYaSolicito(
                    existe
                );

            }

        } catch (error) {

            console.log(error);

        }

    }

    const puedeSolicitar =

        usuario?.rol ===
        "ORGANIZACION";

    async function solicitar() {

        try {

            await guardarSolicitud({

                observacion:
                    "Solicitud enviada",

                usuario: {
                    id: usuario.id
                },

                donacion: {
                    id: donacion.id
                }

            });

            setYaSolicito(true);

            alert(
                "Solicitud enviada correctamente."
            );

        } catch (error) {

            console.log(error);

            alert(
                "No se pudo enviar la solicitud."
            );

        }

    }

    return (

        <div className="card-donacion">

            <h4>

                <i className="bi bi-box-seam-fill me-2"></i>

                {donacion.titulo}

            </h4>

            <p>
                {donacion.descripcion}
            </p>

            <p>

                <i className="bi bi-grid me-2"></i>

                <strong>
                    Categoría:
                </strong>

                {" "}

                {
                    donacion.categoria?.nombre
                }

            </p>

            <p>

                <i className="bi bi-box2 me-2"></i>

                <strong>
                    Cantidad:
                </strong>

                {" "}

                {
                    donacion.cantidad
                }

            </p>

            <p>

                <i className="bi bi-calendar-event me-2"></i>

                <strong>
                    Vence:
                </strong>

                {" "}

                {
                    donacion.fechaVencimiento
                }

            </p>

            <div className="mt-3">

                {

                    donacion.estado ===
                    "DISPONIBLE"

                    &&

                    <span
                        className="
                            badge
                            bg-success
                            px-3
                            py-2
                        "
                    >

                        Disponible

                    </span>

                }

                {

                    donacion.estado ===
                    "RESERVADA"

                    &&

                    <span
                        className="
                            badge
                            bg-dark
                            px-3
                            py-2
                        "
                    >

                        Reservada

                    </span>

                }

                {

                    donacion.estado ===
                    "ENTREGADA"

                    &&

                    <span
                        className="
                            badge
                            bg-secondary
                            px-3
                            py-2
                        "
                    >

                        Entregada

                    </span>

                }

            </div>

            {

                puedeSolicitar

                &&

                !yaSolicito

                &&

                donacion.estado ===
                "DISPONIBLE"

                && (

                    <button
                        className="
                            btn
                            btn-success
                            w-100
                            mt-3
                        "
                        onClick={solicitar}
                    >

                        <i className="bi bi-hand-index-thumb me-2"></i>

                        Solicitar Donación

                    </button>

                )

            }

            {

                yaSolicito && (

                    <div
                        className="
                            alert
                            alert-secondary
                            text-center
                            mt-3
                            mb-0
                        "
                    >

                        <i className="bi bi-check-circle me-2"></i>

                        Solicitud enviada

                    </div>

                )

            }

            {

                donacion.estado ===
                "RESERVADA"

                &&

                !yaSolicito && (

                    <div
                        className="
                            alert
                            alert-dark
                            text-center
                            mt-3
                            mb-0
                        "
                    >

                        Esta donación ya fue reservada.

                    </div>

                )

            }

            {

                donacion.estado ===
                "ENTREGADA"

                && (

                    <div
                        className="
                            alert
                            alert-dark
                            text-center
                            mt-3
                            mb-0
                        "
                    >

                        Esta donación ya fue entregada.

                    </div>

                )

            }

        </div>

    );

}

export default DonationCard;