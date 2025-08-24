
const pool = require('../config/db');

exports.getStores = async (req, res) => {
    try {
        const userId = req.user.id;
       
        const query = `
            SELECT 
                s.id, s.name, s.address, 
                AVG(r.rating) AS overall_rating,
                ur.rating AS user_submitted_rating
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?
            GROUP BY s.id
        `;
        const [stores] = await pool.query(query, [userId]);
        res.json(stores);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};


exports.submitRating = async (req, res) => {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    if (rating < 1 || rating > 5) {
        return res.status(400).json({ msg: 'Rating must be between 1 and 5' });
    }

    try {
     
        const query = `
            INSERT INTO ratings (user_id, store_id, rating) 
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE rating = VALUES(rating)
        `;
        await pool.query(query, [userId, storeId, rating]);
        res.json({ msg: 'Rating submitted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};