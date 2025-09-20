import React from "react";
import { Form, InputGroup, Button, Row, Col } from "react-bootstrap";

const SearchBar = ({ searchTerm, setSearchTerm, onSearch, onClear }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  const handleClear = () => {
    setSearchTerm("");
    onClear();
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Row>
        <Col md={8}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search sweets by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-secondary" type="submit">
              Search
            </Button>
            {searchTerm && (
              <Button variant="outline-danger" onClick={handleClear}>
                Clear
              </Button>
            )}
          </InputGroup>
        </Col>
      </Row>
    </Form>
  );
};

export default SearchBar;
