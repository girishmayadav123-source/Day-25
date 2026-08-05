import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 8%",
        backgroundColor: "#0F766E",
        color: "#fff",
        position: "sticky",
        top: "0",
        zIndex: "1000",
      }}
    >
      <h2>🏠 Smart Logix  Homes</h2>

      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "30px",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link to="/" style={{color:"black", textDecoration:"none"}}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/properties" style={{color:"black", textDecoration:"none"}}>
            Properties
          </Link>
        </li>

        <li>
          <Link to="/agents" style={{color:"black", textDecoration:"none"}}>
            Agents
          </Link>
        </li>

        <li>
          <Link to="/services" style={{color:"black", textDecoration:"none"}}>
            Services
          </Link>
        </li>

        <li>
          <Link to="/contact" style={{color:"black", textDecoration:"none"}}>
            Contact
          </Link>
        </li>
      </ul>

     
    </nav>
  );
}

export default Navbar;