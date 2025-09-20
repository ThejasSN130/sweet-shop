import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Table,
  Modal,
  Form,
  Alert,
} from "react-bootstrap";
import { sweetsAPI } from "../../services/api";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    image: "",
  });

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getSweets();
      setSweets(response.data);
    } catch (error) {
      toast.error("Failed to fetch sweets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSweet) {
        await sweetsAPI.updateSweet(editingSweet._id, formData);
        toast.success("Sweet updated successfully");
      } else {
        await sweetsAPI.addSweet(formData);
        toast.success("Sweet added successfully");
      }
      setShowModal(false);
      setEditingSweet(null);
      setFormData({
        name: "",
        category: "",
        price: "",
        quantity: "",
        image: "",
      });
      fetchSweets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString(),
      image: sweet.image || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this sweet?")) {
      try {
        await sweetsAPI.deleteSweet(id);
        toast.success("Sweet deleted successfully");
        fetchSweets();
      } catch (error) {
        toast.error("Failed to delete sweet");
      }
    }
  };

  const handleRestock = async (sweet) => {
    const quantity = prompt(`Enter quantity to add to ${sweet.name}:`);
    if (quantity && !isNaN(quantity) && parseInt(quantity) > 0) {
      try {
        await sweetsAPI.restockSweet(sweet._id, parseInt(quantity));
        toast.success("Sweet restocked successfully");
        fetchSweets();
      } catch (error) {
        toast.error("Failed to restock sweet");
      }
    }
  };

  const openAddModal = () => {
    setEditingSweet(null);
    setFormData({ name: "", category: "", price: "", quantity: "", image: "" });
    setShowModal(true);
  };

  if (loading) {
    return (
      <Container className="mt-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <div className="flex-grow-1 d-flex flex-column">
      <Container className="py-4 flex-grow-1">
        <Row className="mb-4">
          <Col>
            <h2>Admin Dashboard</h2>
          </Col>
          <Col className="text-end">
            <Button variant="primary" onClick={openAddModal}>
              Add New Sweet
            </Button>
          </Col>
        </Row>

        <Card className="flex-grow-1">
          <Card.Body>
            <Table responsive striped hover>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sweets.map((sweet) => (
                  <tr key={sweet._id}>
                    <td>
                      <img
                        src={
                          sweet.image ||
                          "https://via.placeholder.com/50x50?text=No+Image"
                        }
                        alt={sweet.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                        }}
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/50x50?text=No+Image";
                        }}
                      />
                    </td>
                    <td>{sweet.name}</td>
                    <td>{sweet.category}</td>
                    <td>${sweet.price}</td>
                    <td>
                      <span
                        className={sweet.quantity === 0 ? "text-danger" : ""}
                      >
                        {sweet.quantity}
                      </span>
                    </td>
                    <td>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(sweet)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline-success"
                        size="sm"
                        className="me-2"
                        onClick={() => handleRestock(sweet)}
                      >
                        Restock
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(sweet._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Container>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingSweet ? "Edit Sweet" : "Add New Sweet"}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="url"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingSweet ? "Update" : "Add"} Sweet
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
