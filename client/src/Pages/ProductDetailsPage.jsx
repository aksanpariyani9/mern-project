import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Alert, Spinner, Button } from 'react-bootstrap';
import axios from 'axios';
import '../App.css'; // Import the new CSS file

const ProductDetailsPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const API_BASE_URL = 'http://localhost:5001/api/client';

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/products/${id}`);
                setProduct(response.data);
            } catch (err) {
                if (err.response && err.response.status === 404) {
                    setError('Product not found.');
                } else {
                    setError('Failed to load product details. Please check the server connection.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" variant="warning" />
                <p className="mt-2" style={{ color: '#ffc107' }}>Loading product details...</p>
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

    // Check if the product is available to prevent errors
    if (!product) {
        return <Container className="py-5"><Alert variant="info" className="text-center">Product data is not available.</Alert></Container>;
    }

    return (
        <Container className="py-5">
            <Card className="product-card bg-dark text-white border-warning shadow-lg">
                <Row className="g-0">
                    <Col md={6}>
                        {product.imageUrl && (
                            <div className="image-container">
                                <Card.Img
                                    src={`http://localhost:5000${product.imageUrl}`}
                                    alt={product.name}
                                    className="product-image"
                                />
                            </div>
                        )}
                    </Col>
                    <Col md={6} className="d-flex align-items-center">
                        <Card.Body className="d-flex flex-column h-100 p-4">
                            <Card.Title className="text-warning display-4 fw-bold mb-3">
                                {product.name}
                            </Card.Title>
                            <Card.Text className="lead text-muted mb-4">
                                {product.description}
                            </Card.Text>
                            <ul className="list-unstyled product-details-list">
                                <li><strong>Price:</strong> <span className="text-warning h4">${product.price}</span></li>
                                <li><strong>Category:</strong> {product.category?.name || 'N/A'}</li>
                                <li><strong>Vintage Era:</strong> {product.vintageEra || 'N/A'}</li>
                                <li><strong>Material:</strong> {product.material || 'N/A'}</li>
                                <li><strong>Condition:</strong> {product.condition || 'N/A'}</li>
                                <li><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}</li>
                            </ul>
                            <div className="mt-auto pt-4">
                                <Button 
                                    variant="warning" 
                                    size="lg" 
                                    className="add-to-cart-btn"
                                    disabled={product.stock === 0}
                                >
                                    {product.stock > 0 ? 'Add to Cart' : 'Currently Unavailable'}
                                </Button>
                            </div>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>
        </Container>
    );
};

export default ProductDetailsPage;