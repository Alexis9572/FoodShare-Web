import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Registro() {

    const navigate = useNavigate();

    const [usuario, setUsuario] = useState({

        nombre: "",
        apellido: "",
        correo: "",
        telefono: "",
        password: "",
        rol: "DONANTE"

    });

    function handleChange(e) {

        setUsuario({

            ...usuario,
            [e.target.name]: e.target.value

        });

    }

    async function registrar(e) {

        e.preventDefault();

        try {

            await api.post("/usuarios", usuario);

            alert("Usuario registrado correctamente");

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert("Error al registrar");

        }

    }

    return (

        <div
            className="container"
            style={{
                marginTop: "110px",
                minHeight: "80vh",
                display: "flex",
                alignItems: "center"
            }}
        >

            <div className="row align-items-center justify-content-center w-100">

                {/* IMAGEN */}

                <div className="col-lg-6 order-lg-1 order-2 text-center d-none d-lg-block">

                    <img
                        src="/images/Registrar.png"
                        alt="FoodShare"
                        className="hero-img"
                        style={{
                            width: "85%"
                        }}
                    />

                </div>

                {/* FORMULARIO */}

                <div className="col-lg-5 col-md-8 order-lg-2 order-1">

                    <div
                        className="card border-0 shadow-lg"
                        style={{
                            borderRadius: "30px",
                            overflow: "hidden",
                            background: "rgba(255,255,255,.80)",
                            backdropFilter: "blur(25px)"
                        }}
                    >

                        <div
                            className="text-center text-white p-1"
                            style={{
                                background:
                                    "linear-gradient(135deg,#22c55e,#16a34a)"
                            }}
                        >

                            <i
                                className="bi bi-person-plus-fill"
                                style={{
                                    fontSize: "45px"
                                }}
                            ></i>

                            <h3 className="mt-2 fw-bold">

                                Crear Cuenta

                            </h3>

                            <p className="mb-0">

                                Únete a FoodShare

                            </p>

                        </div>

                        <div className="card-body p-1">

                            <form onSubmit={registrar}>

                                <input
                                    className="form-control mb-3"
                                    placeholder="Nombre"
                                    name="nombre"
                                    onChange={handleChange}
                                    required
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Apellido"
                                    name="apellido"
                                    onChange={handleChange}
                                    required
                                />

                                <input
                                    type="email"
                                    className="form-control mb-3"
                                    placeholder="Correo electrónico"
                                    name="correo"
                                    onChange={handleChange}
                                    required
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Teléfono"
                                    name="telefono"
                                    onChange={handleChange}
                                />

                                <input
                                    type="password"
                                    className="form-control mb-3"
                                    placeholder="Contraseña"
                                    name="password"
                                    onChange={handleChange}
                                    required
                                />

                                <select
                                    className="form-select mb-4"
                                    name="rol"
                                    value={usuario.rol}
                                    onChange={handleChange}
                                >

                                    <option value="DONANTE">

                                        Donante

                                    </option>

                                    <option value="ORGANIZACION">

                                        Organización

                                    </option>

                                </select>

                                <div className="d-grid">

                                    <button
                                        className="btn btn-success btn-lg"
                                        style={{
                                            borderRadius: "15px"
                                        }}
                                    >

                                        <i className="bi bi-check-circle me-2"></i>

                                        Registrarse

                                    </button>

                                </div>

                                <div className="text-center mt-4">

                                    <small className="text-muted">

                                        ¿Ya tienes cuenta?

                                    </small>

                                    <br />

                                    <button
                                        type="button"
                                        className="btn btn-link text-success text-decoration-none"
                                        onClick={() => navigate("/login")}
                                    >

                                        Iniciar sesión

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

export default Registro;