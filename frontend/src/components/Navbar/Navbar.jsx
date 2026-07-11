import { Link } from "react-router-dom";
import "./Navbar.css";


function Navbar() {

const usuario = JSON.parse(
    localStorage.getItem("usuario")
);

    return (

        <nav className="navbar navbar-expand-lg navbar-custom">

            <div className="container">

<Link className="navbar-brand logo" to="/">

    <img
        src="/images/foodshare.png"
        alt="FoodShare"
        className="logo-img"
    />

</Link>

                <button
                    className="navbar-toggler"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu">

                    <span className="navbar-toggler-icon"></span>

                </button>

                <div className="collapse navbar-collapse" id="menu">

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Inicio
                            </Link>
                        </li>


{
usuario?.rol === "ADMIN"

&&

<li className="nav-item">

    <Link
        className="nav-link"
        to="/dashboard"
    >

        Dashboard

    </Link>

</li>
}

{
usuario?.rol === "DONANTE"
&&

<li className="nav-item">

    <Link
        to="/mis-donaciones"
        className="nav-link"
    >

        Mis Donaciones

    </Link>

</li>

}

{
    usuario?.rol ===
    "ORGANIZACION"

    &&

    <li className="nav-item">

        <Link
            className="nav-link"
            to="/mis-solicitudes"
        >

            Mis Solicitudes

        </Link>

    </li>
}

{
    usuario?.rol === "DONANTE" && (

        <li className="nav-item">

            <Link
                className="nav-link"
                to="/solicitudes-recibidas"
            >

                Solicitudes

            </Link>

        </li>

    )
}
{/*
{
    usuario &&
    (
        usuario.rol === "ADMIN" ||
        usuario.rol === "DONANTE"
    ) && (

        <li className="nav-item">

            <Link
                className="nav-link"
                to="/nueva-donacion"
            >

                Publicar Donación

            </Link>

        </li>

    )
}
*/}

{
    !usuario ? (

        <>

            <li className="nav-item">

                <Link
                    className="nav-link"
                    to="/login"
                >

                    Ingresar

                </Link>

            </li>

        </>

    ) : (

        <>

            <li className="nav-item">

                <span
                    className="nav-link"
                >

                    <strong> Hola, {usuario.nombre} </strong>

                </span>

            </li>

            <li className="nav-item">

                                    <button
                                        className="btn-logout"
                                        onClick={() => {

                                            localStorage.removeItem(
                                                "usuario"
                                            );

                                            window.location.href="/";

                                        }}
                                    >

                                        <i className="bi bi-box-arrow-right me-1"></i>

                                        Cerrar sesión


                                    </button>

            </li>

        </>

    )
}
                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;