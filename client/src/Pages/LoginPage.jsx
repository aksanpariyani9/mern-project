import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios'; // Import Axios

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5001/api/client/login', {
        email,
        password,
      });

      // Axios automatically parses JSON and throws an error for non-2xx responses
      // So if we get here, it's a successful response (status 200)
      console.log('Login successful:', response.data);
      login(); // Update AuthContext state
      navigate('/'); // Redirect to homepage

    } catch (err) {
      // Axios error handling is more centralized
      if (err.response) {
        // Server responded with a status other than 2xx
        setError(err.response.data.message || 'Login failed. Please check your credentials.');
        console.error('Login failed (server response):', err.response.data);
      } else if (err.request) {
        // Request was made but no response was received
        setError('No response from server. Please check your network connection.');
        console.error('Login failed (no response):', err.request);
      } else {
        // Something else happened while setting up the request
        setError('An unexpected error occurred during login.');
        console.error('Login failed (request setup):', err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: '25rem', maxWidth: '90%' }} className="p-4 shadow-lg bg-dark text-white border-warning">
        <Card.Body>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
            Welcome Back
          </h2>
          <p className="text-center text-light mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Please login to continue your journey with Pariyani Legacy.
          </p>

          {error && <Alert variant="danger" className="text-center">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-secondary text-white border-secondary"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formBasicPassword">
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

          <p className="text-center mt-4 mb-0" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Don't have an account?{' '}
            <Link to="/register" className="text-warning fw-bold text-decoration-none">
              Register here
            </Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LoginPage;