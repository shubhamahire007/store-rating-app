
import React, { useState } from 'react';

const RatingModal = ({ storeName, currentRating, onClose, onSubmit }) => {
    const [rating, setRating] = useState(currentRating);
    const [hoverRating, setHoverRating] = useState(0);

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <h2>Rate {storeName}</h2>
                <div className="star-rating">
                    {[...Array(5)].map((_, index) => {
                        const ratingValue = index + 1;
                        return (
                            <span
                                key={ratingValue}
                                className={ratingValue <= (hoverRating || rating) ? 'star-filled' : 'star-empty'}
                                onClick={() => setRating(ratingValue)}
                                onMouseEnter={() => setHoverRating(ratingValue)}
                                onMouseLeave={() => setHoverRating(0)}
                            >
                                ★
                            </span>
                        );
                    })}
                </div>
                <div className="modal-actions">
                    <button onClick={() => onSubmit(rating)} className="btn btn-primary">Submit</button>
                    <button onClick={onClose} className="btn">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default RatingModal;