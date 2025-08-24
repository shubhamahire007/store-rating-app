// frontend/src/pages/UserDashboard.js
import React, { useState, useEffect } from "react";
import api from "../api";
import StoreCard from "../components/StoreCard"; // Assume you created this component

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await api.get("/user/stores");
        setStores(res.data);
      } catch (error) {
        console.error("Failed to fetch stores", error);
      }
    };
    fetchStores();
  }, []);

  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRatingSubmit = async (storeId, rating) => {
    try {
      await api.post("/user/ratings", { storeId, rating });
    
      const res = await api.get("/user/stores");
      setStores(res.data);
    } catch (error) {
      console.error("Failed to submit rating", error);
    }
  };

  return (
    <div>
      <h1>Find and Rate Stores</h1>
      <input
        type="text"
        placeholder="Search by Name or Address..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="store-list">
        {filteredStores.map((store) => (
          <StoreCard key={store.id} store={store} onRate={handleRatingSubmit} />
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
