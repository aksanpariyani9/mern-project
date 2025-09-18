import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, Spinner, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const API_BASE_URL = 'http://localhost:5001/api/client';

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/products`);
                setProducts(response.data);
            } catch (err) {
                setError('Failed to load products. Please check the server connection.');
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" variant="warning" />
                <p className="mt-2" style={{ color: '#ffc107', fontFamily: 'Nunito, sans-serif' }}>Loading products...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger" className="text-center">
                    {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5 vh-100">
            <h1 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                Our Products
            </h1>
            <Row xs={1} md={2} lg={3} className="g-4">
                {products.length === 0 ? (
                    <Col><Alert variant="info" className="text-center">No products found at the moment.</Alert></Col>
                ) : (
                    products.map((product) => (
                        <Col key={product._id}>
                            <Card className="bg-dark text-white border-warning h-100 shadow-lg" style={{ transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.03)' } }}>
                                <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
                                    {product.imageUrl && (
                                        <Card.Img 
                                            variant="top" 
                                            src={`http://localhost:5000${product.imageUrl}`} 
                                            alt={product.name} 
                                            style={{ height: '300px', objectFit: 'cover' }} 
                                        />
                                    )}
                                    <Card.Body>
                                        <Card.Title className="text-warning" style={{ fontFamily: 'Playfair Display, serif' }}>
                                            {product.name}
                                        </Card.Title>
                                        <Card.Text className="text-muted" style={{ fontFamily: 'Nunito, sans-serif' }}>
                                            {product.description.substring(0, 70)}...
                                        </Card.Text>
                                        <div className="d-flex justify-content-between align-items-center mt-3">
                                            <span className="h4 mb-0 text-warning" style={{ fontFamily: 'Playfair Display, serif' }}>${product.price}</span>
                                            <Button variant="outline-warning" size="sm">View Details</Button>
                                        </div>
                                    </Card.Body>
                                </Link>
                            </Card>
                        </Col>
                    ))
                )}
            </Row>
        </Container>
    );
};

export default ProductsPage;