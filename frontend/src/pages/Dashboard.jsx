import React, { useState, useEffect } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import SweetCard from "../components/SweetCard";
import SearchBar from "../components/SearchBar";
import { sweetsAPI } from "../services/api";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getSweets();
      setSweets(response.data);
      setFilteredSweets(response.data);
    } catch (error) {
      toast.error("Failed to fetch sweets");
      console.error("Error fetching sweets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setFilteredSweets(sweets);
      return;
    }

    try {
      const response = await sweetsAPI.searchSweets({
        name: searchTerm,
      });
      setFilteredSweets(response.data);
    } catch (error) {
      toast.error("Search failed");
      console.error("Search error:", error);
    }
  };

  const handleClear = () => {
    setFilteredSweets(sweets);
  };

  if (loading) {
    return (
      <Container className="mt-5">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-2">Loading sweets...</p>
        </div>
      </Container>
    );
  }

  return (
    <div className="flex-grow-1 d-flex flex-column">
      <Container className="py-4 flex-grow-1">
        <h2 className="mb-4">Sweet Shop Dashboard</h2>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={handleSearch}
          onClear={handleClear}
        />

        {filteredSweets.length === 0 ? (
          <Alert variant="info" className="text-center">
            {searchTerm
              ? "No sweets found matching your search."
              : "No sweets available."}
          </Alert>
        ) : (
          <Row>
            {filteredSweets.map((sweet) => (
              <Col key={sweet._id} md={6} lg={4} xl={3} className="mb-4">
                <SweetCard sweet={sweet} onUpdate={fetchSweets} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Dashboard;
