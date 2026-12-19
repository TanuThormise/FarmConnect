import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
function Home() {
    return (
        <>
            <Navbar />
            <section className="py-5 bg-light">
                <div className="container py-5">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <span className="badge bg-success-subtle text-success mb-3 p-2">
                                Connecting Farmers & Workers
                            </span>
                            <h1 className="display-4 fw-bold">
                                Find the Right Agricultural Workers
                                <span className="text-success"> Easily.</span>
                            </h1>
                            <p className="lead text-muted mt-3">
                                FarmConnect helps farmers find skilled agricultural
                                workers and helps workers discover new work
                                opportunities in their villages.
                            </p>
                            <div className="d-flex gap-3 mt-4 flex-wrap">
                                <Link to="/login" className="btn btn-success btn-lg">
                                    Find Workers
                                </Link>
                                <Link to="/register" className="btn btn-outline-success btn-lg">
                                    Join as Worker
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-5 text-center mt-5 mt-lg-0">
                            <div className="display-1">🌾👨‍🌾</div>
                            <h4 className="text-success mt-3">
                                Growing Together
                            </h4>
                        </div>

                    </div>
                </div>
            </section>
            <section className="py-5">
                <div className="container py-4">

                    <div className="text-center mb-5">
                        <h2 className="fw-bold">
                            How <span className="text-success">FarmConnect</span> Works
                        </h2>
                        <p className="text-muted">
                            Finding agricultural workers is now simple and convenient.
                        </p>
                    </div>

                    <div className="row g-4 ">
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm h-100 text-center p-4">
                                <div className="display-4 mb-3">🔍</div>
                                <h5 className="fw-bold">1. Find Workers</h5>
                                <p className="text-muted mb-0">
                                    Farmers can search for available agricultural workers
                                    based on their requirements.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm h-100 text-center p-4">
                                <div className="display-4 mb-3">📩</div>
                                <h5 className="fw-bold">2. Send Request</h5>
                                <p className="text-muted mb-0">
                                    Send work requests with job descriptions and offered wages.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm h-100 text-center p-4">
                                <div className="display-4 mb-3">🤝</div>
                                <h5 className="fw-bold">3. Connect</h5>
                                <p className="text-muted mb-0">
                                    Workers can accept requests and connect directly with farmers.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-5 bg-light">
                <div className="container py-4">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">
                            Why Choose <span className="text-success">FarmConnect?</span>
                        </h2>
                        <p className="text-muted">
                            Making agricultural work connections easier and faster.
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6 col-lg-3">
                            <div className="text-center p-3">
                                <div className="display-5 mb-3">🌾</div>
                                <h5 className="fw-bold">Easy Discovery</h5>
                                <p className="text-muted">
                                    Find agricultural workers based on your requirements.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="text-center p-3">
                                <div className="display-5 mb-3">📍</div>
                                <h5 className="fw-bold">Local Connections</h5>
                                <p className="text-muted">
                                    Discover workers from nearby villages.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="text-center p-3">
                                <div className="display-5 mb-3">🤝</div>
                                <h5 className="fw-bold">Direct Contact</h5>
                                <p className="text-muted">
                                    Connect directly with farmers and workers.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="text-center p-3">
                                <div className="display-5 mb-3">⚡</div>
                                <h5 className="fw-bold">Simple Requests</h5>
                                <p className="text-muted">
                                    Send and manage work requests easily.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section> <Footer />
        </>
    );
}
export default Home;