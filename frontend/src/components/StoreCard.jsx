
import React, { useState } from 'react';
import RatingModal from './RatingModal';

const StoreCard = ({ store, onRate }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleRatingSubmit = (rating) => {
        onRate(store.id, rating);
        setIsModalOpen(false);
    };

    return (
        <div className="store-card">
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            <div className="ratings-info">
                <span>Overall: {parseFloat(store.overall_rating || 0).toFixed(1)} ★</span>
                <span>Your Rating: {store.user_submitted_rating || 'Not Rated'}</span>
            </div>
            <button onClick={() => setIsModalOpen(true)}>
                {store.user_submitted_rating ? 'Modify Rating' : 'Submit Rating'}
            </button>

            {isModalOpen && (
                <RatingModal
                    storeName={store.name}
                    currentRating={store.user_submitted_rating || 0}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleRatingSubmit}
                />
            )}
        </div>
    );
};

export default StoreCard;