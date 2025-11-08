
import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
    rating: number;
    totalStars?: number;
    className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, totalStars = 5, className }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

    return (
        <div className={`flex items-center ${className}`}>
            {[...Array(fullStars)].map((_, i) => (
                <Star key={`full-${i}`} className="w-4 h-4 text-amber-400 fill-current" />
            ))}
            {halfStar && (
                 <Star key="half" className="w-4 h-4 text-amber-400 fill-current" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0% 100%)' }} />
            )}
            {[...Array(emptyStars)].map((_, i) => (
                <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300 fill-current" />
            ))}
        </div>
    );
};

export default StarRating;
