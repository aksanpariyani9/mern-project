import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

const AdminDashboardPage = () => {
  const [data, setData] = useState({ users: 0, products: 0, categories: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes, categoriesRes] = await Promise.all([
          axios.get('http://localhost:5000/api/users'),
          axios.get('http://localhost:5000/api/products'),
          axios.get('http://localhost:5000/api/categories'),
        ]);

        setData({
          users: usersRes.data.length,
          products: productsRes.data.length,
          categories: categoriesRes.data.length,
        });
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please check the server connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Container className="text-center pt-5">
        <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
          Loading Dashboard...
        </h2>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="pt-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5 vh-100">
      <h1 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
        Admin Dashboard
      </h1>
      <Row className="justify-content-center">
        {/* Users Card */}
        <Col md={4} className="mb-4">
          <Card className="bg-dark text-white text-center shadow-lg border-warning h-100">
            <Card.Body>
              <h2 className="display-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                {data.users}
              </h2>
              <Card.Title className="mt-3" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.5rem' }}>
                Total Users
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>

        {/* Products Card */}
        <Col md={4} className="mb-4">
          <Card className="bg-dark text-white text-center shadow-lg border-warning h-100">
            <Card.Body>
              <h2 className="display-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                {data.products}
              </h2>
              <Card.Title className="mt-3" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.5rem' }}>
                Total Products
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>

        {/* Categories Card */}
        <Col md={4} className="mb-4">
          <Card className="bg-dark text-white text-center shadow-lg border-warning h-100">
            <Card.Body>
              <h2 className="display-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                {data.categories}
              </h2>
              <Card.Title className="mt-3" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.5rem' }}>
                Total Categories
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboardPage;