import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const CategoryProductsPage = () => {
    const { id } = useParams();
    const [products, setProducts] = useState([]);
    const [categoryName, setCategoryName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const API_BASE_URL = 'http://localhost:5001/api/client';

    useEffect(() => {
        const fetchCategoryProducts = async () => {
            try {
                // Fetch the category details first to get the name
                const categoryResponse = await axios.get(`${API_BASE_URL}/categories/${id}`);
                setCategoryName(categoryResponse.data.name);

                // Now fetch products filtered by that category ID
                const productsResponse = await axios.get(`${API_BASE_URL}/products?categoryId=${id}`);
                setProducts(productsResponse.data);
            } catch (err) {
                if (err.response && err.response.status === 404) {
                    setError('Category not found.');
                } else {
                    setError('Failed to load products for this category. Please check the server connection.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryProducts();
    }, [id]);

    if (loading) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" variant="warning" />
                <p className="mt-2" style={{ color: '#ffc107', fontFamily: 'Nunito, sans-serif' }}>Loading products...</p>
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
                Products in {categoryName}
            </h1>
            <Row xs={1} md={2} lg={3} className="g-4">
                {products.length === 0 ? (
                    <Col xs={12}>
                        <Alert variant="info" className="text-center">No products found in this category.</Alert>
                    </Col>
                ) : (
                    products.map((product) => (
                        <Col key={product._id}>
                            <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
                                <Card className="bg-dark text-white border-warning h-100 shadow-lg product-card">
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
                                            <span className="h4 mb-0 text-warning">${product.price}</span>
                                        </div>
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

export default CategoryProductsPage;