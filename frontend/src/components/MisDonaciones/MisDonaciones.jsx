import {
    useEffect,
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    obtenerMisDonaciones,
    eliminarDonacion
}
from "../../services/donacionService";

function MisDonaciones() {

    const navigate =
        useNavigate();

    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuario"
            )
        );

    const [
        donaciones,
        setDonaciones
    ] = useState([]);

    useEffect(() => {

        if (usuario) {

            cargar();

        }

    }, []);

    async function cargar() {

        try {

            const data =
                await obtenerMisDonaciones(
                    usuario.id
                );

            setDonaciones(data);

        } catch (error) {

            console.log(error);

        }

    }

    async function eliminar(id) {

        const confirmar =
            window.confirm(
                "¿Deseas eliminar esta donación?"
            );

        if (!confirmar) return;

        try {

            await eliminarDonacion(id);

            cargar();

        } catch (error) {

            console.log(error);

            alert(
                "No se pudo eliminar."
            );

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

            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-5
                "
            >

                <h2
                    className="fw-bold"
                >

                    <i className="bi bi-box-seam me-2"></i>

                    Mis Donaciones

                </h2>

                <button
                    className="btn btn-dark"
                    onClick={() =>
                        navigate(
                            "/nueva-donacion"
                        )
                    }
                >

                    <i className="bi bi-plus-lg me-2"></i>

                    Nueva Donación

                </button>

            </div>

            {
                donaciones.length === 0 && (

                    <div
                        className="
                            alert
                            alert-secondary
                        "
                    >

                        Aún no has publicado
                        ninguna donación.

                    </div>

                )
            }

            <div className="row">

                {

                    donaciones.map(
                        (d) => (

                            <div
                                className="
                                    col-lg-4
                                    col-md-6
                                    mb-4
                                "
                                key={d.id}
                            >

                                <div
                                    className="
                                        card
                                        shadow-sm
                                        border-0
                                        h-100
                                    "
                                    style={{
                                        borderRadius:
                                            "20px"
                                    }}
                                >

                                    <div
                                        className="
                                            card-body
                                            p-4
                                        "
                                    >

                                        <h4
                                            className="
                                                fw-bold
                                                mb-3
                                            "
                                        >

                                            {d.titulo}

                                        </h4>

                                        <p
                                            className="
                                                text-muted
                                            "
                                        >

                                            {
                                                d.descripcion
                                            }

                                        </p>

                                        <p>

                                            <strong>

                                                Categoría:

                                            </strong>

                                            {" "}

                                            {
                                                d.categoria
                                                    ?.nombre
                                            }

                                        </p>

                                        <p>

                                            <strong>

                                                Cantidad:

                                            </strong>

                                            {" "}

                                            {
                                                d.cantidad
                                            }

                                        </p>

                                        <p>

                                            <strong>

                                                Vence:

                                            </strong>

                                            {" "}

                                            {
                                                d.fechaVencimiento
                                            }

                                        </p>

                                        <div
                                            className="
                                                mb-4
                                            "
                                        >

                                            {

                                                d.estado ===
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

                                                d.estado ===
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

                                                d.estado ===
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
    d.estado === "DISPONIBLE"
    &&
    !d.tieneSolicitudes
    && (

        <div
            className="
                d-flex
                gap-2
            "
        >

            <button
                className="
                    btn
                    btn-outline-dark
                    flex-fill
                "
                onClick={() =>
                    navigate(
                        `/editar-donacion/${d.id}`
                    )
                }
            >

                <i className="bi bi-pencil-square me-2"></i>

                Editar

            </button>

            <button
                className="
                    btn
                    btn-dark
                    flex-fill
                "
                onClick={() =>
                    eliminar(
                        d.id
                    )
                }
            >

                <i className="bi bi-trash me-2"></i>

                Eliminar

            </button>

        </div>

    )
}

{
    (
        d.estado !== "DISPONIBLE"
        ||
        d.tieneSolicitudes
    )

    &&

    <div
        className="
            alert
            alert-light
            text-center
            mb-0
        "
    >

        <i className="bi bi-lock-fill me-2"></i>

        {

            d.tieneSolicitudes

            ?

            "Esta donación ya fue solicitada y no puede modificarse."

            :

            "Esta donación ya no puede ser modificada."

        }

    </div>
}

                                    </div>

                                </div>

                            </div>

                        )
                    )

                }

            </div>

        </div>

    );

}

export default MisDonaciones;