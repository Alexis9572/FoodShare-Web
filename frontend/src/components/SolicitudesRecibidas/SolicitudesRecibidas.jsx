import { useEffect, useState } from "react";

import {
    obtenerSolicitudesRecibidas,
    aceptarSolicitud,
    rechazarSolicitud,
    marcarEntrega
}
from "../../services/solicitudService";


function SolicitudesRecibidas() {


    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );


    const [
        solicitudes,
        setSolicitudes
    ] = useState([]);


    const [
        mensaje,
        setMensaje
    ] = useState("");



    useEffect(() => {

        if(usuario){

            cargar();

        }

    }, []);



    async function cargar(){

        try{

            const data =
                await obtenerSolicitudesRecibidas(
                    usuario.id
                );

            setSolicitudes(data);


        }catch(error){

            console.log(error);

        }

    }



    async function aceptar(id){

        try{

            await aceptarSolicitud(id);

            setMensaje(
                "Solicitud aceptada correctamente"
            );

            cargar();


        }catch(error){

            console.log(error);

        }

    }



    async function rechazar(id){

        try{

            await rechazarSolicitud(id);


            setMensaje(
                "Solicitud rechazada"
            );


            cargar();


        }catch(error){

            console.log(error);

        }

    }



async function confirmarEntrega(id){

    try{

        await marcarEntrega(id);

        setMensaje(
            "Entrega confirmada. Esperando confirmación de la organización."
        );

        cargar();

    }catch(error){

        console.log(error);

    }

}



    return (

        <div
            className="container"
            style={{
                marginTop:"130px",
                marginBottom:"80px"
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
                    className="
                    fw-bold
                    "
                >

                    <i className="bi bi-inbox me-2"></i>

                    Solicitudes Recibidas


                </h2>


                <span
                    className="
                    badge
                    border
                    border-dark
                    text-dark
                    px-3
                    py-2
                    "
                >

                    {solicitudes.length}
                    {" "}
                    Solicitudes


                </span>


            </div>




            {
                mensaje && (

                    <div
                        className="
                        alert
                        border
                        border-dark
                        bg-white
                        text-dark
                        shadow-sm
                        "
                        style={{
                            borderRadius:"15px"
                        }}
                    >

                        <i className="bi bi-check-circle me-2"></i>

                        {mensaje}


                    </div>


                )
            }





            {
                solicitudes.length === 0 && (

                    <div
                        className="
                        card
                        border
                        border-dark
                        shadow-sm
                        p-4
                        text-center
                        "
                        style={{
                            borderRadius:"20px"
                        }}
                    >

                        <i
                            className="
                            bi
                            bi-envelope-x
                            fs-1
                            "
                        ></i>


                        <h5
                            className="mt-3"
                        >

                            No tienes solicitudes


                        </h5>


                    </div>


                )
            }





            {
                solicitudes.map((s)=>(


                    <div
                        key={s.id}

                        className="
                        card
                        border
                        border-dark
                        shadow-sm
                        mb-4
                        "

                        style={{
                            borderRadius:"22px"
                        }}

                    >


                        <div
                            className="
                            card-body
                            p-4
                            "
                        >



                            <div
                                className="
                                d-flex
                                justify-content-between
                                align-items-center
                                "
                            >


                                <h4
                                    className="
                                    fw-bold
                                    "
                                >

                                    <i className="bi bi-box-seam me-2"></i>

                                    {s.donacion?.titulo}


                                </h4>



                                <span
                                    className="
                                    badge
                                    border
                                    border-dark
                                    text-dark
                                    px-3
                                    py-2
                                    "
                                >

                                    {s.estado}


                                </span>


                            </div>





                            <hr />




                            <p>

                                <strong>
                                    Organización:
                                </strong>

                                {" "}

                                {s.usuario?.nombre}


                            </p>




                            <p>

                                <strong>
                                    Fecha:
                                </strong>

                                {" "}

                                {
                                    s.fechaSolicitud
                                    ?.substring(0,10)
                                }


                            </p>





                            <p>

                                <strong>
                                    Estado donación:
                                </strong>

                                {" "}

                                {s.donacion?.estado}


                            </p>






                            {
                                s.estado==="PENDIENTE"
                                &&

                                (

                                <div
                                    className="
                                    d-flex
                                    gap-3
                                    mt-4
                                    "
                                >


                                    <button

                                        className="
                                        btn
                                        btn-dark
                                        px-4
                                        "

                                        onClick={()=>
                                            aceptar(s.id)
                                        }

                                    >

                                        <i className="bi bi-check-lg me-2"></i>

                                        Aceptar


                                    </button>





                                    <button

                                        className="
                                        btn
                                        btn-outline-dark
                                        px-4
                                        "

                                        onClick={()=>
                                            rechazar(s.id)
                                        }

                                    >

                                        <i className="bi bi-x-lg me-2"></i>

                                        Rechazar


                                    </button>



                                </div>

                                )

                            }






{
s.estado === "ACEPTADA"
&&
s.donacion?.estado === "RESERVADA"
&& (

<div className="mt-4">

<button
className="btn btn-dark"
onClick={() =>
    confirmarEntrega(s.id)
}
>

<i className="bi bi-box-seam me-2"></i>

Confirmar entrega realizada

</button>

</div>

)
}






                            {
                                s.donacion?.estado==="ENTREGADA"

                                &&

                                (

                                <div
                                    className="
                                    mt-4
                                    p-3
                                    border
                                    border-dark
                                    text-center
                                    "
                                    style={{
                                        borderRadius:"15px"
                                    }}
                                >

                                    <i className="bi bi-check-circle me-2"></i>

                                    Donación entregada correctamente


                                </div>


                                )

                            }



                        </div>


                    </div>



                ))

            }



        </div>

    );


}


export default SolicitudesRecibidas;