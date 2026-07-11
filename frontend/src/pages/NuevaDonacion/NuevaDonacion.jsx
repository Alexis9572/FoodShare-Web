import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { obtenerCategorias } from "../../services/categoriaService";

import {
    guardarDonacion,
    actualizarDonacion,
    obtenerDonacionPorId
} from "../../services/donacionService";

function NuevaDonacion() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [mensaje, setMensaje] = useState("");

    const [categorias, setCategorias] = useState([]);

    const [tipoMensaje, setTipoMensaje] = useState("");

        const [donacion, setDonacion] = useState({

            titulo: "",

            descripcion: "",

            cantidad: "",

            fechaVencimiento: "",

            categoriaId: ""

        });

useEffect(() => {

    cargarCategorias();

    if (id) {

        cargarDonacion();

    }

}, [id]);

async function cargarCategorias() {

    try {

        const data = await obtenerCategorias();

        setCategorias(data);

    } catch (error) {

        console.log(error);

    }

}

    async function cargarDonacion() {

        try {

            const data = await obtenerDonacionPorId(id);

            setDonacion({

                titulo: data.titulo,

                descripcion: data.descripcion,

                cantidad: data.cantidad,

                fechaVencimiento: data.fechaVencimiento,

                categoriaId: data.categoria?.id || ""

            });

        } catch (error) {

            console.log(error);

        }

    }

    function handleChange(e) {

        setDonacion({

            ...donacion,

            [e.target.name]: e.target.value

        });

    }

    async function guardar(e) {

        e.preventDefault();

        try {

const usuarioLogeado = JSON.parse(
    localStorage.getItem("usuario")
);

const datos = {

    titulo: donacion.titulo,
    descripcion: donacion.descripcion,
    cantidad: Number(donacion.cantidad),
    fechaVencimiento: donacion.fechaVencimiento,
    estado: "DISPONIBLE",

    usuario: {
        id: usuarioLogeado.id
    },

    categoria: {
        id: Number(donacion.categoriaId)
    }

};

console.log(datos);

            if (id) {

                await actualizarDonacion(id, datos);

                setMensaje("Donación actualizada correctamente.");

            } else {

                await guardarDonacion(datos);

                setMensaje("Donación registrada correctamente.");

            setDonacion({

                titulo: "",

                descripcion: "",

                cantidad: "",

                fechaVencimiento: "",

                categoriaId: ""

            });

            }

            setTipoMensaje("success");

            setTimeout(() => {

                navigate("/");

            }, 1200);

        } catch (error) {

            console.log(error);

            setMensaje("Ocurrió un error.");

            setTipoMensaje("danger");

        }

    }

return (

    <div
        className="container"
        style={{
            marginTop: "110px",
            marginBottom: "50px"
        }}
    >

        <div className="row justify-content-center">

            <div className="col-lg-10">

                <div
                    className="card border-0 shadow-lg"
                    style={{
                        borderRadius: "30px",
                        overflow: "hidden",
                        background:
                            "rgba(255,255,255,.85)",
                        backdropFilter:
                            "blur(20px)"
                    }}
                >

                    {/* CABECERA */}

                    <div
                        className="p-5"
                        style={{
                            background:
                                "linear-gradient(135deg,#22c55e,#16a34a)",
                            color: "white"
                        }}
                    >

                        <h2 className="fw-bold mb-2">

                            <i className="bi bi-box2-heart me-3"></i>

                            {
                                id
                                    ? "Editar Donación"
                                    : "Publicar Donación"
                            }

                        </h2>

                        <p
                            className="mb-0"
                            style={{
                                opacity: ".9"
                            }}
                        >

                            Comparte alimentos y ayuda a reducir el desperdicio.

                        </p>

                    </div>

                    {/* FORMULARIO */}

                    <div className="card-body p-5">

                        {

                            mensaje &&

                            <div
                                className={`alert alert-${tipoMensaje}`}
                            >
                                {mensaje}
                            </div>

                        }

                        <form onSubmit={guardar}>

                            <div className="row">

                                <div className="col-md-6 mb-4">

                                    <label className="fw-semibold mb-2">

                                        Título

                                    </label>

                                    <input
                                        className="form-control form-control-lg"
                                        name="titulo"
                                        value={donacion.titulo}
                                        onChange={handleChange}
                                        placeholder="Ej. Frutas frescas"
                                        required
                                    />

                                </div>

                                <div className="col-md-6 mb-4">

                                    <label className="fw-semibold mb-2">

                                        Categoría

                                    </label>

                                    <select
                                        className="form-select form-select-lg"
                                        name="categoriaId"
                                        value={donacion.categoriaId}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">

                                            Seleccione

                                        </option>

                                        {

                                            categorias.map(categoria => (

                                                <option
                                                    key={categoria.id}
                                                    value={categoria.id}
                                                >

                                                    {categoria.nombre}

                                                </option>

                                            ))

                                        }

                                    </select>

                                </div>

                            </div>

                            <div className="mb-4">

                                <label className="fw-semibold mb-2">

                                    Descripción

                                </label>

                                <textarea
                                    rows="5"
                                    className="form-control"
                                    name="descripcion"
                                    value={donacion.descripcion}
                                    onChange={handleChange}
                                    placeholder="Describe los alimentos..."
                                    required
                                />

                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-4">

                                    <label className="fw-semibold mb-2">

                                        Cantidad

                                    </label>

                                    <input
                                        type="number"
                                        className="form-control form-control-lg"
                                        name="cantidad"
                                        value={donacion.cantidad}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                    />

                                </div>

                                <div className="col-md-6 mb-4">

                                    <label className="fw-semibold mb-2">

                                        Fecha de vencimiento

                                    </label>

                                    <input
                                        type="date"
                                        className="form-control form-control-lg"
                                        name="fechaVencimiento"
                                        value={donacion.fechaVencimiento}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            <div className="d-grid mt-4">

                                <button
                                    className="btn btn-success btn-lg"
                                    style={{
                                        borderRadius: "15px",
                                        padding: "15px"
                                    }}
                                >

                                    <i className="bi bi-check-circle me-2"></i>

                                    {

                                        id
                                            ? "Actualizar Donación"
                                            : "Publicar Donación"

                                    }

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    </div>

);

}

export default NuevaDonacion;