import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { sweetsAPI } from "../services/api";
import { toast } from "react-toastify";

const SweetCard = ({ sweet, onUpdate }) => {
  const handlePurchase = async () => {
    try {
      await sweetsAPI.purchaseSweet(sweet._id);
      toast.success("Purchase successful!");
      onUpdate(); // Refresh the sweets list
    } catch (error) {
      toast.error(error.response?.data?.message || "Purchase failed");
    }
  };

  return (
    <Card className="h-100 shadow-sm">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={sweet.image || "/placeholder-sweet.jpg"}
          style={{ height: "200px", objectFit: "cover" }}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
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
        <Card.Title className="h5">{sweet.name}</Card.Title>
        <Card.Text className="text-muted mb-2">
          <strong>Category:</strong> {sweet.category}
        </Card.Text>
        <Card.Text className="text-muted mb-2">
          <strong>Price:</strong> ${sweet.price}
        </Card.Text>
        <Card.Text className="text-muted mb-3">
          <strong>Quantity:</strong> {sweet.quantity}
        </Card.Text>

        <div className="mt-auto">
          <Button
            variant="primary"
            className="w-100"
            onClick={handlePurchase}
            disabled={sweet.quantity === 0}
          >
            {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default SweetCard;
