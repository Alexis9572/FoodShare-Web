import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Login() {

    const navigate = useNavigate();

    const [datos, setDatos] = useState({
        correo: "",
        password: ""
    });

    const [mensaje, setMensaje] = useState("");

    function handleChange(e) {

        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        });

    }

    async function iniciarSesion(e) {

        e.preventDefault();

        try {

            const response = await api.post(
                "/usuarios/login",
                datos
            );

            localStorage.setItem(
                "usuario",
                JSON.stringify(response.data)
            );

            alert(
                `Bienvenido ${response.data.nombre}`
            );

            window.location.href = "/";

        } catch (error) {

            console.log(error);

            setMensaje(
                "Correo o contraseña incorrectos."
            );

        }

    }

    return (

        <div
            className="container"
            style={{
                paddingTop: "75px",
                paddingBottom: "80px"
            }}
        >

            <div className="row align-items-center justify-content-center">
                {/* IMAGEN */}

                <div className="col-lg-6 text-center d-none d-lg-block">

                    <img

                        src="/images/Login.png"

                        alt="FoodShare"

                        style={{
                            width: "90%",
                            animation:
                                "float 4s ease-in-out infinite"
                        }}

                    />

                </div>
                {/* FORMULARIO */}

                <div className="col-lg-5">

                    <div
                        className="card border-0 shadow-lg"
                        style={{
                            borderRadius: "25px",
                            overflow: "hidden",
                            background:
                                "rgba(255,255,255,.85)",
                            backdropFilter: "blur(15px)"
                        }}
                    >

                        <div
                            className="text-center p-4"
                            style={{
                                background:
                                    "linear-gradient(135deg,#ffffff,#f8fafc)"
                            }}
                        >

                            <i
                                className="bi bi-person-circle"
                                style={{
                                    fontSize: "55px",
                                    color: "#22c55e"
                                }}
                            ></i>

                            <h3
                                className="fw-bold mt-3"
                                style={{
                                    color: "#1e293b"
                                }}
                            >

                                Iniciar Sesión

                            </h3>

                            <p className="text-muted mb-0">

                                Ingresa para continuar en FoodShare

                            </p>

                        </div>

                        <div className="card-body p-4">

                            {

                                mensaje && (

                                    <div className="alert alert-danger">

                                        {mensaje}

                                    </div>

                                )

                            }

                            <form
                                onSubmit={iniciarSesion}
                            >

                                <div className="mb-3">

                                    <label className="fw-semibold">

                                        Correo

                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="correo"
                                        value={datos.correo}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="fw-semibold">

                                        Contraseña

                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        value={datos.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="d-grid">

                                    <button
                                        className="btn btn-success btn-lg"
                                        style={{
                                            borderRadius: "12px"
                                        }}
                                    >

                                        <i className="bi bi-box-arrow-in-right me-2"></i>

                                        Ingresar

                                    </button>

                                </div>

                                <div className="text-center mt-4">

                                    <small className="text-muted">

                                        ¿No tienes cuenta?

                                    </small>

                                    <br />

                                    <button
                                        type="button"
                                        className="btn btn-link text-success text-decoration-none"
                                        onClick={() =>
                                            navigate("/registro")
                                        }
                                    >

                                        Crear una cuenta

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

export default Login;