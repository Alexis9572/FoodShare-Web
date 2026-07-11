import "./Hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {

    const navigate = useNavigate();

const usuario = JSON.parse(
    localStorage.getItem("usuario")
);
    return (

        <section className="hero">

            <div className="container">

                <div className="row align-items-center">

                    <div className="col-lg-6">

                        <span className="hero-badge">

                            Plataforma Solidaria

                        </span>

                        <h1>

                            Reduce el desperdicio de alimentos.

                        </h1>

                        <p>

                            FoodShare conecta personas, empresas y
                            organizaciones para donar alimentos de manera
                            rápida, segura y organizada.

                        </p>

<div className="hero-buttons">

    {

        usuario &&
        (
            usuario.rol === "ADMIN" ||
            usuario.rol === "DONANTE"
        ) && (

            <button
                className="btn btn-success"
                onClick={() =>
                    navigate("/nueva-donacion")
                }
            >

                Publicar Donación

            </button>

        )

    }

    <button
        className="btn btn-outline-success"
        onClick={() =>
            window.scrollTo({
                top: 700,
                behavior: "smooth"
            })
        }
    >

        Ver Donaciones

    </button>

</div>

                    </div>


                    <div className="col-lg-6 text-center">

                        <img

                            src="/images/hero-food.png"

                            className="hero-img"

                            alt="FoodShare"

                        />

                    </div>

                </div>

            </div>

        </section>
        

    );

}

export default Hero;