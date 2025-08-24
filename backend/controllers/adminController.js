
const pool = require('../config/db');
const bcrypt = require('bcryptjs');

exports.addUser = async (req, res) => {
    const { name, email, password, address, role } = req.body;
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = { name, email, password: hashedPassword, address, role };
        await pool.query('INSERT INTO users SET ?', newUser);
        res.status(201).json({ msg: 'User created successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addStore = async (req, res) => {
    const { name, email, address, owner_id } = req.body;
    try {
        const newStore = { name, email, address, owner_id };
        await pool.query('INSERT INTO stores SET ?', newStore);
        res.status(201).json({ msg: 'Store created successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getUsers = async (req, res) => {
    // Logic to get all users, applying filters from req.query
    try {
        const [users] = await pool.query('SELECT id, name, email, address, role FROM users');
        res.json(users);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getStores = async (req, res) => {
    // Logic to get all stores with average ratings
    try {
         const query = `
            SELECT s.id, s.name, s.email, s.address, AVG(r.rating) AS rating
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            GROUP BY s.id
        `;
        const [stores] = await pool.query(query);
        res.json(stores);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};