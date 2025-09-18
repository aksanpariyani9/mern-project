import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AboutUsPage = () => {
  return (
    <Container className="py-5 text-white">
      <h1 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
        About Pariyani Legacy
      </h1>

      <Row className="mb-5 align-items-center">
        <Col md={6}>
          <img
            src="https://via.placeholder.com/600x400/343a40/ffc107?text=Our+Heritage" // Placeholder image for heritage
            alt="Pariyani Legacy Heritage"
            className="img-fluid rounded shadow-lg"
          />
        </Col>
        <Col md={6}>
          <h2 className="mb-3 mt-4 mt-md-0" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
            Our Rich Heritage
          </h2>
          <p style={{ fontFamily: 'Nunito, sans-serif', lineHeight: '1.7' }}>
            Pariyani Legacy is more than just a store; it's a journey through time, a curated collection of stories etched in exquisite antiques. Founded on a passion for history and craftsmanship, we've dedicated ourselves to unearthing and preserving pieces that resonate with elegance and character from bygone eras. Each item is chosen for its unique narrative and the unparalleled artistry it embodies.
          </p>
          <p style={{ fontFamily: 'Nunito, sans-serif', lineHeight: '1.7' }}>
            We believe that true luxury lies in the rarity and soul of an object. Our legacy is built on providing a gateway to the past, allowing you to connect with the timeless beauty and enduring value of true vintage craftsmanship.
          </p>
        </Col>
      </Row>

      <Row className="mb-5 flex-row-reverse align-items-center">
        <Col md={6}>
          <img
            src="https://via.placeholder.com/600x400/343a40/ffc107?text=Our+Mission" // Placeholder image for mission
            alt="Pariyani Legacy Mission"
            className="img-fluid rounded shadow-lg"
          />
        </Col>
        <Col md={6}>
          <h2 className="mb-3 mt-4 mt-md-0" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
            Our Mission & Vision
          </h2>
          <p style={{ fontFamily: 'Nunito, sans-serif', lineHeight: '1.7' }}>
            Our mission is to connect discerning collectors and enthusiasts with exceptional antiques and vintage pieces, fostering an appreciation for historical artistry and sustainable luxury. We aim to be the premier destination for those seeking unique additions to their collections, homes, or as meaningful gifts.
          </p>
          <p style={{ fontFamily: 'Nunito, sans-serif', lineHeight: '1.7' }}>
            We envision a world where the beauty of the past is celebrated and integrated into contemporary living, proving that true style is eternal. We are committed to authenticity, quality, and delivering an unparalleled customer experience.
          </p>
        </Col>
      </Row>

      <h2 className="text-center mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
        Meet Our Founders
      </h2>
      <Row className="justify-content-center">
        <Col md={4} className="mb-4">
          <Card className="bg-dark text-white text-center h-100 border-warning">
            <Card.Img
              variant="top"
              src="https://via.placeholder.com/150/212529/ffc107?text=Founder+1"
              alt="Founder 1"
              className="rounded-circle mx-auto mt-4"
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
            <Card.Body>
              <Card.Title style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                Mr. Anuj Pariyani
              </Card.Title>
              <Card.Text style={{ fontFamily: 'Nunito, sans-serif' }}>
                A visionary with over two decades of experience in antique procurement and restoration. His keen eye ensures every piece meets our stringent quality standards.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="bg-dark text-white text-center h-100 border-warning">
            <Card.Img
              variant="top"
              src="https://via.placeholder.com/150/212529/ffc107?text=Founder+2"
              alt="Founder 2"
              className="rounded-circle mx-auto mt-4"
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
            <Card.Body>
              <Card.Title style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
                Mrs. Riya Pariyani
              </Card.Title>
              <Card.Text style={{ fontFamily: 'Nunito, sans-serif' }}>
                The creative force behind our brand's aesthetic, combining a deep love for art history with a modern curatorial approach.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUsPage;