import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:5001/api/client/register', {
        username,
        email,
        password,
      });

      setSuccess(response.data.message || 'Registration successful! Please login.');
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'Registration failed. Please try again.');
      } else if (err.request) {
        setError('No response from server. Please check your network connection.');
      } else {
        setError('An unexpected error occurred during registration.');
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
            Join Pariyani Legacy
          </h2>
          <p className="text-center text-light mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Create your account to unlock exclusive treasures.
          </p>

          {error && <Alert variant="danger" className="text-center">{error}</Alert>}
          {success && <Alert variant="success" className="text-center">{success}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-secondary text-white border-secondary"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              />
            </Form.Group>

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

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-secondary text-white border-secondary"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formConfirmPassword">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? 'Registering...' : 'Register'}
            </Button>
          </Form>

          <p className="text-center mt-4 mb-0" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Already have an account?{' '}
            <Link to="/login" className="text-warning fw-bold text-decoration-none">
              Login here
            </Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default RegisterPage;