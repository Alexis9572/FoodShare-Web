import { useEffect, useState } from "react";

import Hero from "../../components/Hero/Hero";
import Stats from "../../components/Stats/Stats";
import Categories from "../../components/Categories/Categories";
import DonationList from "../../components/DonationList/DonationList";

import { obtenerCategorias }
from "../../services/categoriaService";

function Home() {

    const [busqueda, setBusqueda] = useState("");

    const [categorias, setCategorias] = useState([]);

    const [categoriaSeleccionada,
        setCategoriaSeleccionada] = useState("");

    useEffect(() => {

        cargarCategorias();

    }, []);

    async function cargarCategorias() {

        try {

            const data =
                await obtenerCategorias();

            setCategorias(data);

        } catch (error) {

            console.log(error);

        }

    }

    return (

        <>

            <Hero />


            <div className="container mt-5">

                <div className="row">

                    <div className="col-md-8 mb-3">

                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder=" Buscar alimentos..."
                            value={busqueda}
                            onChange={(e) =>
                                setBusqueda(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="col-md-4 mb-3">

                        <select
                            className="form-select form-select-lg"
                            value={
                                categoriaSeleccionada
                            }
                            onChange={(e) =>
                                setCategoriaSeleccionada(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                Todas las categorías
                            </option>

                            {

                                categorias.map(
                                    (categoria) => (

                                    <option
                                        key={categoria.id}
                                        value={categoria.id}
                                    >

                                        {
                                            categoria.nombre
                                        }

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                </div>

            </div>

            <DonationList
                busqueda={busqueda}
                categoriaSeleccionada={
                    categoriaSeleccionada
                }
            />

        </>

    );

}

export default Home;