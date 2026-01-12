import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">Yash Raj</div>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/blogs">All Blogs</Link>
                    <Link to="/create">Create Blog</Link>
                    <Link to="/about">About</Link>
                </div>

                <div className="nav-actions">
                    <button
                        className="theme-btn"
                        onClick={() => setDarkMode((prev) => !prev)}
                        aria-label="Toggle Dark Mode"
                    >
                        {darkMode ? "🌞" : "🌙"}
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
