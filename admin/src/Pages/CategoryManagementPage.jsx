import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const CategoryManagementPage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({});
    const [formData, setFormData] = useState({
        name: '', description: '', image: null
    });

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/categories`);
            setCategories(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch categories. Please check the server connection.');
            setLoading(false);
        }
    };

    const handleModalClose = () => {
        setShowModal(false);
        setIsEditing(false);
        setCurrentCategory({});
        setFormData({ name: '', description: '', image: null });
    };

    const handleAddClick = () => {
        setIsEditing(false);
        setShowModal(true);
    };

    const handleEditClick = (category) => {
        setIsEditing(true);
        setCurrentCategory(category);
        setFormData({
            name: category.name,
            description: category.description,
            image: null
        });
        setShowModal(true);
    };

    const handleDelete = async (categoryId) => {
        if (window.confirm('Are you sure you want to delete this category? This will also affect products in this category.')) {
            try {
                await axios.delete(`${API_BASE_URL}/categories/${categoryId}`);
                fetchCategories(); 
            } catch (err) {
                setError('Failed to delete category.');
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
        data.append('name', formData.name);
        data.append('description', formData.description);
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (isEditing) {
                await axios.put(`${API_BASE_URL}/categories/${currentCategory._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await axios.post(`${API_BASE_URL}/categories`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            handleModalClose();
            fetchCategories();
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
                Category Management
            </h1>
            <Button variant="warning" onClick={handleAddClick} className="mb-4">
                Add New Category
            </Button>
            <Table striped bordered hover responsive variant="dark">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.length > 0 ? (
                        categories.map((category, index) => (
                            <tr key={category._id}>
                                <td>{index + 1}</td>
                                <td>
                                    {category.imageUrl && (
                                        <img src={`http://localhost:5000${category.imageUrl}`} alt={category.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                                    )}
                                </td>
                                <td>{category.name}</td>
                                <td>{category.description}</td>
                                <td>
                                    <Button variant="outline-warning" size="sm" className="me-2" onClick={() => handleEditClick(category)}>
                                        Edit
                                    </Button>
                                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(category._id)}>
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr><td colSpan="5" className="text-center">No categories found.</td></tr>
                    )}
                </tbody>
            </Table>

            {/* Add/Edit Category Modal */}
            <Modal show={showModal} onHide={handleModalClose} centered>
                <Modal.Header closeButton className="bg-dark text-white border-warning">
                    <Modal.Title style={{ fontFamily: 'Playfair Display, serif' }}>
                        {isEditing ? 'Edit Category' : 'Add New Category'}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="bg-dark text-white">
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3" controlId="formName">
                            <Form.Label className="text-warning">Name</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="bg-secondary text-white border-secondary"
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formDescription">
                            <Form.Label className="text-warning">Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                className="bg-secondary text-white border-secondary"
                            />
                        </Form.Group>
                        <Form.Group controlId="formFile" className="mb-3">
                            <Form.Label className="text-warning">Image</Form.Label>
                            <Form.Control type="file" name="image" onChange={handleFileChange} className="bg-secondary text-white border-secondary" required={!isEditing} />
                        </Form.Group>
                        <Button variant="warning" type="submit" className="w-100 mt-3">
                            {isEditing ? 'Update Category' : 'Add Category'}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default CategoryManagementPage;