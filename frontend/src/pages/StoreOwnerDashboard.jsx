// frontend/src/pages/StoreOwnerDashboard.js
import React, { useState, useEffect } from 'react';
import api from '../api';
import DataTable from '../components/DataTable';

const StoreOwnerDashboard = () => {
    const [dashboardData, setDashboardData] = useState({
        averageRating: 0,
        usersWhoRated: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/store-owner/dashboard');
                setDashboardData(res.data);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const columns = [
        { header: 'User Name', accessor: 'name' },
        { header: 'Rating Given', accessor: 'rating' },
        { header: 'Date', accessor: 'updated_at' },
    ];
    
    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h1>Your Store Dashboard</h1>
            <h2>
                Average Rating: {parseFloat(dashboardData.averageRating).toFixed(2)} / 5
            </h2>
            <h3>Users Who Rated Your Store</h3>
            <DataTable columns={columns} data={dashboardData.usersWhoRated} />
        </div>
    );
};

export default StoreOwnerDashboard;