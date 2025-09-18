import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useAuth } from '../Context/AuthContext';

const AdminLoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();


  const STATIC_USERNAME = 'admin';
  const STATIC_PASSWORD = '123';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      if (username === STATIC_USERNAME && password === STATIC_PASSWORD) {
        login();
        navigate('/dashboard');
      } else {
        setError('Invalid username or password.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: '25rem', maxWidth: '90%' }} className="p-4 shadow-lg bg-dark text-white border-warning">
        <Card.Body>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
            Admin Login
          </h2>
          <p className="text-center text-light mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Access the Pariyani Legacy management dashboard.
          </p>
          {error && <Alert variant="danger" className="text-center">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formAdminUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-secondary text-white border-secondary"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              />
            </Form.Group>
            <Form.Group className="mb-4" controlId="formAdminPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-secondary text-white border-secondary"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              />
            </Form.Group>
            <Button
              variant="warning"
              type="submit"
              className="w-100 fw-bold py-2"
              disabled={loading}
              style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.1rem' }}
            >
              {loading ? 'Logging In...' : 'Login'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminLoginPage;