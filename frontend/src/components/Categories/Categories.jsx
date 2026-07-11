import "./Categories.css";

const categorias = [
    {
        nombre: "Frutas",
        icono: "bi-apple"
    },
    {
        nombre: "Verduras",
        icono: "bi-flower1"
    },
    {
        nombre: "Lácteos",
        icono: "bi-cup-hot"
    },
    {
        nombre: "Abarrotes",
        icono: "bi-basket"
    },
    {
        nombre: "Bebidas",
        icono: "bi-cup-straw"
    },
    {
        nombre: "Panadería",
        icono: "bi-bag"
    }
];

function Categories() {

    return (

        <section className="categories">

            <div className="container">

                <h2 className="section-title">

                    Categorías

                </h2>

                <div className="row">

                    {

                        categorias.map((categoria, index) => (

                            <div
                                className="col-lg-2 col-md-4 col-6 mb-4"
                                key={index}
                            >

                                <div className="category-card">

                                    <i className={`bi ${categoria.icono}`}></i>

                                    <span>

                                        {categoria.nombre}

                                    </span>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default Categories;