const ChatPage = () => {
     return (
        <>
        <header className="py-5 text-center">
            <div className="container">
                <h1 className="display-5 fw-bold mb-4">
                    <i className="bi bi-robot me-2" > </i>
                        Chat IA
                    </h1>
                    <p className="lead mt-4">
                        chatea con la ia de Rick y Morty.
                    </p>
                </div>
        </header>
            <section className="d-flex justify-content-center py-5">
                <div className="container">
                    <div className="col-md-8 mx-auto alert alert-info border-0 shadow-sm">
                        <i className="bi bi-info-circle fs-3"></i>
                        <h5 className="mb-1">Ejemplo de uso</h5>
                        <p className="mb-0">Pregunta "Quien es rick sanchez?"</p>
                    </div>
                </div>
                </section>
        </>
        
     );
}

export default ChatPage;