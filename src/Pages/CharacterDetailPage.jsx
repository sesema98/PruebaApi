import { Link, useParams } from "react-router-dom";

const CharacterDetailPage = () => {
    const { id } = useParams();
     return (
        <article className="py-5">
            <div className="container">
                <nav className="mb-4">
                    <Link to="/characters" className="btn btn-outline-primary mb-4">
                        <i className="bi bi-arrow-left-short"></i>
                        Volver
                    </Link>
                </nav>

                <header className="text-center">
                    <h1 className="display-4" tw-bold>
                        Character Detail Page - ID: {id}
                    </h1>
                </header>

                <section className="alert alert-info border-0 shadow-sm">
                    <div className="d-flex align-items-center gap-3">
                        <i className="bi bi-info-circle fs-3"></i>
                        <h5 className="mb-1">Proximamente</h5>
                        <p className="mb-0">La funcionalidad de esta página se implementará pronto.</p>
                    </div>

                </section>
            </div>


        </article>
     );
}

export default CharacterDetailPage;
