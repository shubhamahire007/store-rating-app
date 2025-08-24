import React, { useState, useEffect } from "react";
import api from "../api";
import DataTable from "../components/DataTable";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await api.get("/admin/users");
        const storesRes = await api.get("/admin/stores");
        setUsers(usersRes.data);
        setStores(storesRes.data);
      } catch (error) {
        console.error("Failed to fetch data", error);
      }
    };
    fetchData();
  }, []);

  const userColumns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Role", accessor: "role" },
  ];

  const storeColumns = [
    { header: "Name", accessor: "name" },
    { header: "Location", accessor: "location" },
    { header: "Rating", accessor: "rating" },
  ];

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <section>
        <h2>Users</h2>
        <DataTable columns={userColumns} data={users} />
      </section>
      <section>
        <h2>Stores</h2>
        {/* Store DataTable goes here */}
      </section>
    </div>
  );
};

export default AdminDashboard;
