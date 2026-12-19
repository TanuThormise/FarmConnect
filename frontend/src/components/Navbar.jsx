import { Link } from "react-router-dom";
function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold text-success fs-3" to="/">
                    🌱 FarmConnect
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#farmNavbar"
                    aria-controls="farmNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="farmNavbar">
                    <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
                        <Link className="nav-link fw-semibold" to="/">
                            Home
                        </Link>
                        <Link className="btn btn-outline-success" to="/login">
                            Login
                        </Link>
                        <Link className="btn btn-success" to="/register">
                            Get Started
                        </Link>
                    </div>
                </div>

            </div>
        </nav>
    );
}
export default Navbar;