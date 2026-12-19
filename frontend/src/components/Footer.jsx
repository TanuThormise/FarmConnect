import { Link } from "react-router-dom";
function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-3">
            <div className="container">
                <div className="row g-4">
                    <div className="col-md-5">
                        <h4 className="fw-bold text-success">
                            🌱 FarmConnect
                        </h4>
                        <p className="text-light mt-3">
                            Connecting farmers with agricultural workers
                            and making local work opportunities easier to find.
                        </p>
                    </div>
                    <div className="col-md-3">
                        <h6 className="fw-bold mb-3">Quick Links</h6>
                        <div className="d-flex flex-column gap-2">
                            <Link to="/" className="text-light text-decoration-none">
                                Home
                            </Link>
                            <Link to="/login" className="text-light text-decoration-none">
                                Login
                            </Link>
                            <Link to="/register" className="text-light text-decoration-none">
                                Register
                            </Link>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <h6 className="fw-bold mb-3">Our Mission</h6>
                        <p className="text-light">
                            Helping farmers find workers and helping workers
                            discover agricultural employment opportunities.
                        </p>
                    </div>
                </div>
                <hr className="border-secondary mt-4" />

                <div className="text-center text-light">
                    <small>
                        © {new Date().getFullYear()} FarmConnect. All rights reserved.
                    </small>
                </div>

            </div>
        </footer>
    );
}
export default Footer;