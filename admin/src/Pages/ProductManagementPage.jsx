import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const ProductManagementPage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({});
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', category: '', vintageEra: '', material: '', condition: '', stock: '', image: null
    });

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [productsRes, categoriesRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/products`),
                axios.get(`${API_BASE_URL}/categories`)
            ]);
            setProducts(productsRes.data);
            setCategories(categoriesRes.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch data. Please check the server.');
            setLoading(false);
        }
    };

    const handleModalClose = () => {
        setShowModal(false);
        setIsEditing(false);
        setCurrentProduct({});
        setFormData({ name: '', description: '', price: '', category: '', vintageEra: '', material: '', condition: '', stock: '', image: null });
    };

    const handleAddClick = () => {
        setIsEditing(false);
        setShowModal(true);
    };

    const handleEditClick = (product) => {
        setIsEditing(true);
        setCurrentProduct(product);
        setFormData({
            ...product,
            category: product.category._id,
            image: null
        });
        setShowModal(true);
    };

    const handleDelete = async (productId) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await axios.delete(`${API_BASE_URL}/products/${productId}`);
                fetchData();
            } catch (err) {
                setError('Failed to delete product.');
            }
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        for (const key in formData) {
            if (formData[key] !== null) {
                data.append(key, formData[key]);
            }
        }

        try {
            if (isEditing) {
                await axios.put(`${API_BASE_URL}/products/${currentProduct._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await axios.post(`${API_BASE_URL}/products`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            handleModalClose();
            fetchData();
        } catch (err) {
            setError('Operation failed. Check your input and try again.');
        }
    };

    if (loading) {
        return <Container className="text-center mt-5"><Spinner animation="border" variant="warning" /></Container>;
    }

    if (error) {
        return <Container className="mt-5"><Alert variant="danger" className="text-center">{error}</Alert></Container>;
    }

    return (
        <Container className="py-5 vh-100">
            <h1 className="text-center mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                Product Management
            </h1>
            <Button variant="warning" onClick={handleAddClick} className="mb-4">
                Add New Product
            </Button>
            <Table striped bordered hover responsive variant="dark">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((product, index) => (
                            <tr key={product._id}>
                                <td>{index + 1}</td>
                                <td>
                                    {product.imageUrl && (
                                        <img src={`http://localhost:5000${product.imageUrl}`} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                                    )}
                                </td>
                                <td>{product.name}</td>
                                <td>${product.price}</td>
                                <td>{product.category?.name || 'N/A'}</td>
                                <td>{product.stock}</td>
                                <td>
                                    <Button variant="outline-warning" size="sm" className="me-2" onClick={() => handleEditClick(product)}>
                                        Edit
                                    </Button>
                                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(product._id)}>
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr><td colSpan="7" className="text-center">No products found.</td></tr>
                    )}
                </tbody>
            </Table>

            {/* Add/Edit Product Modal */}
            <Modal show={showModal} onHide={handleModalClose} centered>
                <Modal.Header closeButton className="bg-dark text-white border-warning">
                    <Modal.Title style={{ fontFamily: 'Playfair Display, serif' }}>
                        {isEditing ? 'Edit Product' : 'Add New Product'}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="bg-dark text-white">
                    <Form onSubmit={handleSubmit}>
                        {['name', 'description', 'price', 'vintageEra', 'material', 'condition', 'stock'].map((field) => (
                            <Form.Group className="mb-3" controlId={`form${field}`} key={field}>
                                <Form.Label className="text-warning text-capitalize">{field}</Form.Label>
                                <Form.Control
                                    type={field === 'price' || field === 'stock' ? 'number' : 'text'}
                                    name={field}
                                    value={formData[field]}
                                    onChange={handleChange}
                                    required
                                    className="bg-secondary text-white border-secondary"
                                />
                            </Form.Group>
                        ))}
                        <Form.Group className="mb-3" controlId="formCategory">
                            <Form.Label className="text-warning">Category</Form.Label>
                            <Form.Control as="select" name="category" value={formData.category} onChange={handleChange} required className="bg-secondary text-white border-secondary">
                                <option value="">Select a Category</option>
                                {categories.map(cat => (
                                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                                ))}
                            </Form.Control>
                        </Form.Group>
                        <Form.Group controlId="formFile" className="mb-3">
                            <Form.Label className="text-warning">Image</Form.Label>
                            <Form.Control type="file" name="image" onChange={handleFileChange} className="bg-secondary text-white border-secondary" required={!isEditing} />
                        </Form.Group>
                        <Button variant="warning" type="submit" className="w-100 mt-3">
                            {isEditing ? 'Update Product' : 'Add Product'}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default ProductManagementPage;