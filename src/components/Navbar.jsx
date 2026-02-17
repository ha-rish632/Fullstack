import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
  <h2 className="logo">🚗 CarRental</h2>
      <div className="nav-link">
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/profile">Profile</Link>
      </div>     
</nav>
   
  );
}
export default Navbar;