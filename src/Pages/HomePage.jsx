import { Link } from "react-router-dom";

const HomePage = () => {
     return (
        <article className="py-5">
            <div className="container">
                <div className="text-center">
                    <h1 className="display-4" tw-bold>
                        Bienvenido a Rick y Morty IA
                    </h1>
                    <p className="lead mt-4">
                        Explora personajes de Rick y Morty y chatea con ellos usando IA.
                    </p>
                </div>
                <div className="row g-4 mt-5">
                    <div className="col-md-6">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body text-center">
                                <i className="bi bi-people-fill display-1 text-primary"></i>
                                <h2 className="h4 mt-3">Explorar Personajes</h2>
                                <p className="mt-2">
                                    Navega por una lista de personajes de Rick y Morty y descubre sus detalles.
                                </p>
                                <Link to="/characters" className="btn btn-primary btn-lg">
                                    <i className="bi bi-arrow-right-short"></i>
                                    Navegar
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body text-center">
                                <i className="bi bi-chat-left-text-fill display-1 text-primary"></i>
                                <h2 className="h4 mt-3">Chat con IA </h2>
                                <p className="mt-2">
                                    Pregunta sobre personajes y te ayudara a encontrarlos                                </p>
                                <Link to="/chat" className="btn btn-primary btn-lg">
                                    <i className="bi bi-arrow-right-short"></i>
                                    Iniciar Chat
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div >

        </article>
     );
}

export default HomePage;
