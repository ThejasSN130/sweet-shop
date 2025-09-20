import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      <div className="bg-primary text-white text-center py-5 flex-grow-1 d-flex align-items-center">
        <Container>
          <h1 className="display-4">Welcome to Sweet Shop 🍭</h1>
          <p className="lead">
            Discover the most delicious sweets and desserts from around the
            world!
          </p>
          {!isAuthenticated && (
            <div>
              <Button
                as={Link}
                to="/register"
                variant="light"
                size="lg"
                className="me-3"
              >
                Get Started
              </Button>
              <Button as={Link} to="/login" variant="outline-light" size="lg">
                Login
              </Button>
            </div>
          )}
          {isAuthenticated && (
            <Button as={Link} to="/dashboard" variant="light" size="lg">
              View Sweets
            </Button>
          )}
        </Container>
      </div>

      <div className="bg-light py-5">
        <Container>
          <Row>
            <Col md={4} className="text-center mb-4">
              <div className="h1 mb-3">🍰</div>
              <h3>Fresh & Delicious</h3>
              <p className="text-muted">
                All our sweets are made fresh daily with the finest ingredients.
              </p>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="h1 mb-3">🚚</div>
              <h3>Fast Delivery</h3>
              <p className="text-muted">
                Quick and reliable delivery to your doorstep.
              </p>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="h1 mb-3">💝</div>
              <h3>Perfect Gifts</h3>
              <p className="text-muted">
                Great for birthdays, celebrations, and special occasions.
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Home;
