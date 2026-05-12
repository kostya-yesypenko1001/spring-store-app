import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStore, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link, NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom"; // For navigation
import axios from "axios"; // For making HTTP requests

const Header = () => {
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    try {
      // Send a POST request to the logout endpoint
      await axios.post("http://localhost:8080/auth/logout", {}, { withCredentials: true });
  
      // Clear user information from localStorage
      localStorage.removeItem("user");
  
      // Redirect to login page or home page
      navigate("/"); 
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/home">
          <FontAwesomeIcon icon={faStore} />
          MyShop
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/home">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/orders">Orders</Nav.Link>
            <Nav.Link as={NavLink} to="/cart">
              <FontAwesomeIcon icon={faShoppingCart} />
              <span className="visually-hidden">Cart</span>
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link onClick={handleLogout}>Logout</Nav.Link> {/* Logout button */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
