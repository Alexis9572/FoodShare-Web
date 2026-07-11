function CardDonacion({donacion}){


    return(

        <div className="col-md-4 mb-4">


            <div className="card glass fade-in h-100">


                <div className="card-body text-white">


                    <h4>

                        <i className="bi bi-box-seam"></i>

                        {" "}{donacion.titulo}

                    </h4>


                    <p>

                        {donacion.descripcion}

                    </p>


                    <p>

                        Cantidad: {donacion.cantidad}

                    </p>


                    <span className="badge bg-light text-dark">

                        {donacion.estado}

                    </span>


                    <br/>


                    <button className="btn btn-light btn-modern mt-3">

                        <i className="bi bi-hand-thumbs-up"></i>

                        Solicitar

                    </button>


                </div>


            </div>


        </div>

    )

}


export default CardDonacion;