import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { Container, Row, Col, Button, Card, Alert } from 'react-bootstrap'; // Import Alert for error display
import { Link } from 'react-router-dom';
import axios from 'axios'; // Import Axios
import '../App.css';

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [errorCategories, setErrorCategories] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:5001/api/client/categories');
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setErrorCategories('Failed to load categories. Please try again later.');
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="homepage-wrapper">
      {/* Hero Section */}
      <div className="hero-section text-white text-center d-flex align-items-center justify-content-center">
        <Container>
          <h1 className="display-3 mb-4 animate__animated animate__fadeInDown" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107', textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
            Pariyani Legacy
          </h1>
          <p className="lead mb-5 animate__animated animate__fadeInUp" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.5rem', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
            Unearthing Timeless Elegance, Preserving Priceless Stories.
          </p>
          <Link to="/products" className="animate__animated animate__zoomIn">
            <Button variant="warning" size="lg" className="px-5 py-3 fw-bold shadow-lg" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.2rem' }}>
              Explore Our Collection
            </Button>
          </Link>
        </Container>
      </div>

      {/* About Section Snippet */}
      <Container className="my-5 py-5 text-center text-white">
        <Row className="justify-content-center">
          <Col md={8}>
            <h2 className="mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
              Where Every Piece Tells a Story
            </h2>
            <p className="lead mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Pariyani Legacy is a curated haven for exquisite antiques and vintage treasures. We meticulously source rare artifacts, ensuring each item carries a unique history and unparalleled craftsmanship. Discover a world where the past meets the present in stunning harmony.
            </p>
            <Link to="/about">
              <Button variant="outline-warning" className="px-4 py-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Learn More About Us
              </Button>
            </Link>
          </Col>
        </Row>
      </Container>

      {/* Dynamic Featured Categories */}
      <Container className="py-5">
        <h2 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
          Our Handpicked Selections
        </h2>
        {loadingCategories ? (
          <div className="text-center text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Loading categories...
          </div>
        ) : errorCategories ? (
          <Alert variant="danger" className="text-center" style={{ fontFamily: 'Nunito, sans-serif' }}>
            {errorCategories}
          </Alert>
        ) : categories.length === 0 ? (
          <p className="text-center text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
            No categories available yet.
          </p>
        ) : (
          <Row className="justify-content-center">
            {categories.map((category) => (
              <Col md={4} className="mb-4" key={category._id}>
                <Card className="bg-dark text-white h-100 shadow-lg border-warning">
                 
                  <Card.Img
                    variant="top"
                    src={`http://localhost:5000${category.imageUrl}`}
                    alt={category.name}
                    style={{height:'300px',objectFit:"cover"}}
                  />
                  <Card.Body className="text-center">
                    <Card.Title style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107', fontSize: '1.5rem' }}>
                      {category.name}
                    </Card.Title>
                    <Card.Text style={{ fontFamily: 'Nunito, sans-serif' }}>
                      {category.description || `Explore our collection of ${category.name.toLowerCase()}.`}
                    </Card.Text>
                    <Link to={`/products?category=${category._id}`}>
                      <Button variant="warning" className="mt-3" style={{ fontFamily: 'Nunito, sans-serif' }}>
                        View {category.name}
                      </Button>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default HomePage;