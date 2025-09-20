import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Badge,
  Form,
  InputGroup,
  Spinner,
  Alert,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { sweetsAPI } from "../services/api";
import { toast } from "react-toastify";

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch all sweets from backend
  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getSweets();
      setSweets(response.data);
      setFilteredSweets(response.data);
    } catch (error) {
      toast.error("Failed to fetch sweets");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  // Search/filter handler
  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!searchTerm.trim() && !selectedCategory) {
      setFilteredSweets(sweets);
      return;
    }

    try {
      const response = await sweetsAPI.searchSweets({
        name: searchTerm,
        category: selectedCategory,
      });
      setFilteredSweets(response.data);
    } catch (error) {
      toast.error("Search failed");
      console.error(error);
    }
  };

  // Clear search and filter
  const handleClear = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setFilteredSweets(sweets);
  };

  // Purchase handler
  const handlePurchase = async (id) => {
    if (!isAuthenticated) {
      toast.error("Please login to purchase sweets");
      return;
    }

    try {
      await sweetsAPI.purchaseSweet(id);
      toast.success("Purchase successful!");
      fetchSweets(); // Refresh after purchase
    } catch (error) {
      toast.error(error.response?.data?.message || "Purchase failed");
      console.error(error);
    }
  };

  // Get unique categories
  const categories = [...new Set(sweets.map((sweet) => sweet.category))];

  return (
    <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      {/* Hero Section */}
      <div className="bg-primary text-white text-center py-5">
        <Container>
          <h1 className="display-4">Welcome to Sweet Shop 🍭</h1>
          <p className="lead">
            Discover the most delicious sweets and desserts from around the
            world!
          </p>
          {!isAuthenticated ? (
            <>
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
            </>
          ) : (
            <Button as={Link} to="/dashboard" variant="light" size="lg">
              View Dashboard
            </Button>
          )}
        </Container>
      </div>

      {/* Search & Filter */}
      <div className="bg-light py-4">
        <Container>
          <Form onSubmit={handleSearch}>
            <Row className="justify-content-center">
              <Col md={6}>
                <InputGroup className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Search sweets by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button type="submit" variant="outline-secondary">
                    Search
                  </Button>
                </InputGroup>
              </Col>
              <Col md={4}>
                <Form.Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={2}>
                <Button
                  variant="outline-danger"
                  className="w-100"
                  onClick={handleClear}
                >
                  Clear
                </Button>
              </Col>
            </Row>
          </Form>
        </Container>
      </div>

      {/* Sweets Grid */}
      <Container className="flex-grow-1 py-5">
        <h2 className="text-center mb-5">Our Delicious Sweets</h2>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
            <p className="mt-2">Loading sweets...</p>
          </div>
        ) : filteredSweets.length === 0 ? (
          <Alert variant="info" className="text-center">
            {searchTerm || selectedCategory
              ? "No sweets found matching your search."
              : "No sweets available."}
          </Alert>
        ) : (
          <Row>
            {filteredSweets.map((sweet) => (
              <Col key={sweet._id} md={6} lg={4} xl={3} className="mb-4">
                <Card className="h-100 shadow-sm">
                  <div className="position-relative">
                    <Card.Img
                      variant="top"
                      src={
                        sweet.image ||
                        "https://via.placeholder.com/300x200?text=No+Image"
                      }
                      style={{ height: "200px", objectFit: "cover" }}
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/300x200?text=No+Image";
                      }}
                    />
                    <Badge
                      bg={sweet.quantity > 0 ? "success" : "danger"}
                      className="position-absolute top-0 end-0 m-2"
                    >
                      {sweet.quantity > 0 ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{sweet.name}</Card.Title>
                    <Card.Text className="text-muted mb-2">
                      <strong>Category:</strong> {sweet.category}
                    </Card.Text>
                    <Card.Text className="text-muted mb-2">
                      <strong>Price:</strong> ${sweet.price}
                    </Card.Text>
                    <Card.Text className="text-muted mb-3">
                      <strong>Quantity:</strong> {sweet.quantity}
                    </Card.Text>
                    <Button
                      variant="primary"
                      className="mt-auto w-100"
                      onClick={() => handlePurchase(sweet._id)}
                      disabled={sweet.quantity === 0}
                    >
                      {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Features Section */}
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
