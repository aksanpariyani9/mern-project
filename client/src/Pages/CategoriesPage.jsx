import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CategoriesPage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const API_BASE_URL = 'http://localhost:5001/api/client';

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/categories`);
                setCategories(response.data);
            } catch (err) {
                setError('Failed to load categories. Please check the server connection.');
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" variant="warning" />
                <p className="mt-2" style={{ color: '#ffc107' }}>Loading categories...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert variant="danger" className="text-center">
                    {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h1 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                Browse Categories
            </h1>
            <Row xs={1} md={2} lg={3} className="g-4">
                {categories.length === 0 ? (
                    <Col><Alert variant="info" className="text-center">No categories found at the moment.</Alert></Col>
                ) : (
                    categories.map((category) => (
                        <Col key={category._id}>
                            <Link to={`/categories/${category._id}`} style={{ textDecoration: 'none' }}>
                                <Card className="bg-dark text-white border-warning h-100 shadow-lg category-card" style={{ transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.03)' } }}>
                                    {category.imageUrl && (
                                        <Card.Img 
                                            variant="top" 
                                            src={`http://localhost:5000${category.imageUrl}`} 
                                            alt={category.name} 
                                            style={{ height: '250px', objectFit: 'cover' }} 
                                        />
                                    )}
                                    <Card.Body>
                                        <Card.Title className="text-warning" style={{ fontFamily: 'Playfair Display, serif' }}>
                                            {category.name}
                                        </Card.Title>
                                        <Card.Text className="text-light" style={{ fontFamily: 'Nunito, sans-serif' }}>
                                            {category.description}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Link>
                        </Col>
                    ))
                )}
            </Row>
        </Container>
    );
};

export default CategoriesPage;