function Navbar(){
    return(
        <nav className="navbar">
            <h2 className="logo">Workwell AI </h2>

            <ul className="nav-links">
                <li>Features</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <div className="nav-buttons">
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
            </div>

       </nav>
    );
}
export default Navbar;