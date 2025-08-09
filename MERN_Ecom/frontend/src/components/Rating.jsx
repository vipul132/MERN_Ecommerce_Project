import React, { useState } from 'react';
import '../componentStyles/Rating.css'

function Rating({ value, onRatingChange, disabled }) {
    const [hoverRating, setHoveredRating] = useState(0);
    const [selectedRating, setSelectedRating] = useState(value || 0)

    // handle mouseEnter
    const handleMouseEnter = (rating) => {
        if (!disabled) {
            setHoveredRating(rating)
        }
    }

    // handle mouse leave
    const handleMouseLeave = () => {
        if (!disabled) {
            setHoveredRating(0)
        }
    }

    // handle Click
    const handleClick = (rating) => {
        if (!disabled) {
            setSelectedRating(rating)
            if (onRatingChange) {
                onRatingChange(rating)
            }
        }
    }

    // Generating stars
    const generateStars = () => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            const isFilled = i <= (hoverRating || selectedRating)
            stars.push(
                <span
                    key={i}
                    className={`star ${isFilled ? 'filled' : 'empty'}`}
                    onMouseEnter={()=>(handleMouseEnter(1))}
                    onMouseLeave={handleMouseLeave}
                    onClick={()=>handleClick(i)}
                    style={{pointerEvents:disabled ? 'none' : 'auto'}}
                >
                    ★</span>
            )
        }
        return stars;
    }

    return (
        <div>
            <div className='rating'>{generateStars()}</div>
        </div>
    )
}

export default Rating
