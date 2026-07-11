import "./Stats.css";

function Stats() {

    return (

        <section className="stats">

            <div className="container">

                <div className="row text-center">

                    <div className="col-md-4">

                        <div className="stat-card">

                            <i className="bi bi-box2-heart stat-icon"></i>

                            <h2>120+</h2>

                            <p>Donaciones realizadas</p>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="stat-card">

                            <i className="bi bi-people stat-icon"></i>

                            <h2>80+</h2>

                            <p>Beneficiarios</p>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="stat-card">

                            <i className="bi bi-building stat-icon"></i>

                            <h2>25+</h2>

                            <p>Organizaciones</p>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Stats;