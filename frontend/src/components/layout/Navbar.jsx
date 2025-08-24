
import React from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
const Navbar = () => {
    const { user, logout } = useAuth();

    const guestLinks = (
        <>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/login">Login</Link></li>
        </>
    );

    const authLinks = (
        <>
            <li><span>Hello, {user && user.name}</span></li>
            {user && user.role === 'Normal User' && <li><Link to="/dashboard">Stores</Link></li>}
            {user && user.role === 'System Administrator' && <li><Link to="/admin">Admin Dashboard</Link></li>}
            {user && user.role === 'Store Owner' && <li><Link to="/store-dashboard">My Store</Link></li>}
            <li><a onClick={logout} href="#!">Logout</a></li>
        </>
    );

    return (
        <nav>
            <h1><Link to="/">Store Rater</Link></h1>
            <ul>{user ? authLinks : guestLinks}</ul>
        </nav>
    );
};

export default Navbar;