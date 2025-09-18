import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Assuming react-icons is re-added for this specific page

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // 'success', 'error', 'loading'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    // In a real application, you would send this data to your backend
    // For now, we'll simulate an API call
    console.log('Contact form submitted:', formData);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simulate success or error
      if (Math.random() > 0.1) { // 90% chance of success
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
      } else {
        throw new Error('Something went wrong on the server.');
      }
    } catch (error) {
      setStatus('error');
      console.error('Contact form submission error:', error);
    }
  };

  return (
    <Container className="py-5 text-white">
      <h1 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
        Get in Touch
      </h1>

      <Row className="justify-content-center">
        <Col lg={10}>
          <Card className="bg-dark text-white p-4 shadow-lg border-warning">
            <Card.Body>
              <Row>
                <Col md={6} className="mb-4 mb-md-0">
                  <h3 className="mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                    Send Us a Message
                  </h3>
                  {status === 'success' && (
                    <Alert variant="success" className="text-center" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Thank you for your message! We'll get back to you soon.
                    </Alert>
                  )}
                  {status === 'error' && (
                    <Alert variant="danger" className="text-center" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Failed to send message. Please try again later.
                    </Alert>
                  )}
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="contactName">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-secondary text-white border-secondary"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="contactEmail">
                      <Form.Label>Your Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-secondary text-white border-secondary"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="contactSubject">
                      <Form.Label>Subject</Form.Label>
                      <Form.Control
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="bg-secondary text-white border-secondary"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-4" controlId="contactMessage">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="bg-secondary text-white border-secondary"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      />
                    </Form.Group>
                    <Button
                      variant="warning"
                      type="submit"
                      className="w-100 fw-bold py-2"
                      disabled={status === 'loading'}
                      style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.1rem' }}
                    >
                      {status === 'loading' ? 'Sending...' : 'Send Message'}
                    </Button>
                  </Form>
                </Col>
                <Col md={6}>
                  <h3 className="mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                    Our Details
                  </h3>
                  <div className="d-flex align-items-start mb-3" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    <FaMapMarkerAlt className="text-warning me-3" size={24} />
                    <div>
                      <h5 style={{ color: '#ffc107' }}>Address</h5>
                      <p>123 Legacy Lane, Antique City, AL 90210, India</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-start mb-3" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    <FaPhone className="text-warning me-3" size={24} />
                    <div>
                      <h5 style={{ color: '#ffc107' }}>Phone</h5>
                      <p>+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-start mb-3" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    <FaEnvelope className="text-warning me-3" size={24} />
                    <div>
                      <h5 style={{ color: '#ffc107' }}>Email</h5>
                      <p>info@pariyanilegacy.com</p>
                    </div>
                  </div>
                  <hr className="my-4 border-warning" />
                  <p className="text-muted" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    We aim to respond to all inquiries within 24-48 business hours.
                  </p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;