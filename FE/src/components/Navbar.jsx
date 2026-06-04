import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div style={{ display: "flex", gap: "10px" }}>

            <Link to="/">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/tasks">Tasks</Link>

            <button onClick={logout}>
                Logout
            </button>

        </div>
    );
}

export default Navbar;