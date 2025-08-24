
const pool = require('../config/db');


exports.getDashboardData = async (req, res) => {
    try {
        const ownerId = req.user.id;

        // First, find the store ID managed by this owner
        const [storeRows] = await pool.query('SELECT id FROM stores WHERE owner_id = ?', [ownerId]);
        if (storeRows.length === 0) {
            return res.status(404).json({ msg: 'No store found for this owner.' });
        }
        const storeId = storeRows[0].id;

        // Get the average rating
        const [avgRatingResult] = await pool.query(
            'SELECT AVG(rating) as averageRating FROM ratings WHERE store_id = ?',
            [storeId]
        );
        const averageRating = avgRatingResult[0].averageRating || 0;

        // Get the list of users who submitted ratings
        const [usersWhoRated] = await pool.query(
            `SELECT u.name, u.email, r.rating, r.updated_at 
             FROM ratings r
             JOIN users u ON r.user_id = u.id
             WHERE r.store_id = ?`,
            [storeId]
        );

        res.json({ averageRating, usersWhoRated });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};