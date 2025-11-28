import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ name, image, slug }) => {
    return (
        <Link to={`/shop?category=${slug}`} className="group flex flex-col items-center">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary-500 transition-all duration-300 shadow-sm group-hover:shadow-md bg-gray-200">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                        console.error(`Failed to load image for ${name}:`, image);
                        e.target.src = 'https://via.placeholder.com/150?text=Error';
                    }}
                />
                {/* Overlay removed for debugging */}
            </div>
            <span className="mt-3 text-sm sm:text-base font-medium text-gray-700 group-hover:text-primary-600 transition-colors text-center">
                {name}
            </span>
        </Link>
    );
};

export default CategoryCard;
