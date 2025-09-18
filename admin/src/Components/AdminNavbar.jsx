import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useMatch, useResolvedPath } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const CustomNavLink = ({ children, to, ...props }) => {
  const resolvedPath = useResolvedPath(to);
  const isActive = useMatch({ path: resolvedPath.pathname, end: true });

  return (
    <Nav.Link as={Link} to={to} active={isActive} {...props}>
      {children}
    </Nav.Link>
  );
};

const AdminNavbar = () => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect className="shadow-sm">
      <Container>
        {/* Navbar Brand using Link */}
        <Navbar.Brand as={Link} to="/dashboard" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
          Pariyani Admin
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" style={{ fontFamily: 'Nunito, sans-serif' }}>
            {/* Using the custom NavLink component for proper routing and active state */}
            <CustomNavLink to="/dashboard">Dashboard</CustomNavLink>
            <CustomNavLink to="/products">Products</CustomNavLink>
            <CustomNavLink to="/categories">Categories</CustomNavLink>
            <CustomNavLink to="/users">Users</CustomNavLink>
          </Nav>
          <Nav>
            <Button variant="outline-warning" onClick={handleLogout} style={{ fontFamily: 'Nunito, sans-serif' }}>
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AdminNavbar;