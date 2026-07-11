import { useEffect, useState } from "react";

import {
    obtenerDonaciones,
    eliminarDonacion
} from "../../services/donacionService";

import DonationCard from "../DonationCard/DonationCard";

import "./DonationList.css";

function DonationList({ busqueda, categoriaSeleccionada }) {

    const [donaciones, setDonaciones] = useState([]);   
    const [donacionesFiltradas, setDonacionesFiltradas] = useState([]);

    useEffect(() => {

        cargarDonaciones();

    }, []);
        useEffect(() => {

            let resultado = [...donaciones];

            if (busqueda) {

                resultado = resultado.filter((d) =>
                    d.titulo.toLowerCase()
                        .includes(busqueda.toLowerCase())
                );

            }

            if (categoriaSeleccionada) {

                resultado = resultado.filter(
                    (d) =>
                        d.categoria?.id ===
                        Number(categoriaSeleccionada)
                );

            }

            setDonacionesFiltradas(resultado);

        }, [busqueda, categoriaSeleccionada, donaciones]);

    async function cargarDonaciones() {

        try {

            const data = await obtenerDonaciones();

setDonaciones(data);
setDonacionesFiltradas(data);

        } catch (error) {

            console.log(error);

        }

    }

    async function eliminar(id) {

        const confirmar = window.confirm(
            "¿Deseas eliminar esta donación?"
        );

        if (!confirmar) return;

        try {

            await eliminarDonacion(id);

            cargarDonaciones();

        } catch (error) {

            console.log(error);

            alert("No se pudo eliminar la donación.");

        }

    }

    return (

        <section className="container mt-5">

            <h2 className="mb-4">

                Donaciones Disponibles

            </h2>

            <div className="row">

                {

                    donacionesFiltradas.map((donacion) => (

                        <div
                            className="col-lg-4 mb-4"
                            key={donacion.id}
                        >

                            <DonationCard
                                donacion={donacion}
                                onEliminar={eliminar}
                            />

                        </div>

                    ))

                }

            </div>

        </section>  

    );

}

export default DonationList;