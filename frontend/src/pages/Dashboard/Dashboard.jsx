import { useEffect, useState }
from "react";

import {
    obtenerDashboard
}
from "../../services/dashboardService";

function Dashboard(){

    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuario"
            )
        );

    const [datos,setDatos] =
        useState({

            donaciones:0,
            usuarios:0,
            solicitudes:0,
            reservadas:0,
            entregadas:0,
            ultimas:[]
        });

    useEffect(()=>{

        cargar();

    },[]);

    async function cargar(){

        try{

            const data =
                await obtenerDashboard();

            setDatos(data);

        }catch(error){

            console.log(error);

        }

    }

    return(

        <div
            className="container"
            style={{
                marginTop:"130px",
                marginBottom:"70px"
            }}
        >

            {/* HEADER */}

            <div
                className="shadow-lg p-5 mb-5"
                style={{

                    background:"#111",

                    color:"white",

                    borderRadius:"30px"
                }}
            >

                <h1
                    className="fw-bold"
                >

                    Dashboard Administrativo

                </h1>

                <p
                    className="mb-0 text-secondary"
                >

                    Bienvenido

                    {" "}

                    {usuario?.nombre}

                </p>

            </div>

            {/* TARJETAS */}

            <div
                className="row g-4"
            >

                {[
                    {
                        titulo:"Donaciones",
                        valor:
                            datos.donaciones,
                        icono:
                            "bi-box-seam"
                    },
                    {
                        titulo:"Usuarios",
                        valor:
                            datos.usuarios,
                        icono:
                            "bi-people"
                    },
                    {
                        titulo:"Solicitudes",
                        valor:
                            datos.solicitudes,
                        icono:
                            "bi-envelope"
                    },
                    {
                        titulo:"Reservadas",
                        valor:
                            datos.reservadas,
                        icono:
                            "bi-bookmark-check"
                    },
                    {
                        titulo:"Entregadas",
                        valor:
                            datos.entregadas,
                        icono:
                            "bi-check-circle"
                    }

                ].map((item)=>(

                    <div
                        className="col-lg-4"
                        key={
                            item.titulo
                        }
                    >

                        <div
                            className="card border-0 shadow h-100 p-4 text-center"
                            style={{
                                borderRadius:
                                    "25px",
                                background:
                                    "#fff"
                            }}
                        >

                            <i
                                className={`bi ${item.icono}`}
                                style={{
                                    fontSize:
                                        "45px",
                                    color:
                                        "#111"
                                }}
                            ></i>

                            <h1
                                className="fw-bold mt-3"
                            >

                                {
                                    item.valor
                                }

                            </h1>

                            <p
                                className="text-secondary"
                            >

                                {
                                    item.titulo
                                }

                            </p>

                        </div>

                    </div>

                ))}

            </div>

            {/* IMPACTO */}

            <div
                className="card shadow border-0 mt-5 p-5"
                style={{
                    borderRadius:"30px"
                }}
            >

                <h3
                    className="fw-bold mb-4"
                >

                    Resumen del Sistema

                </h3>

                <p>

                    📦 Existen

                    <strong>

                        {" "}
                        {datos.donaciones}

                    </strong>

                    donaciones registradas.

                </p>

                <p>

                    👥 La plataforma cuenta con

                    <strong>

                        {" "}
                        {datos.usuarios}

                    </strong>

                    usuarios.

                </p>

                <p>

                    📩 Se realizaron

                    <strong>

                        {" "}
                        {datos.solicitudes}

                    </strong>

                    solicitudes.

                </p>

            </div>

            {/* ÚLTIMAS */}

            <div
                className="card shadow border-0 mt-5 p-5"
                style={{
                    borderRadius:"30px"
                }}
            >

                <h3
                    className="fw-bold mb-4"
                >

                    Últimas Donaciones

                </h3>

                <div
                    className="table-responsive"
                >

                    <table
                        className="table align-middle"
                    >

                        <thead>

                        <tr>

                            <th>
                                Título
                            </th>

                            <th>
                                Categoría
                            </th>

                            <th>
                                Estado
                            </th>

                        </tr>

                        </thead>

                        <tbody>

                        {

                            datos.ultimas?.map(

                                (d)=>(

                                <tr
                                    key={
                                        d.id
                                    }
                                >

                                    <td>

                                        {
                                            d.titulo
                                        }

                                    </td>

                                    <td>

                                        {
                                            d.categoria
                                            ?.nombre
                                        }

                                    </td>

                                    <td>

                                        <span
                                            className="badge bg-dark"
                                        >

                                            {
                                                d.estado
                                            }

                                        </span>

                                    </td>

                                </tr>

                            ))

                        }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;