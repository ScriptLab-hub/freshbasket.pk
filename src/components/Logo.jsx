import React from 'react';
import { ShoppingBasket } from 'lucide-react';

const Logo = ({ className = "" }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div className="bg-primary-600 p-2 rounded-full text-white">
                <ShoppingBasket size={24} />
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900 leading-none">
                    Fresh<span className="text-primary-600">Basket</span>
                    <span className="text-secondary-500">.pk</span>
                </span>
                <span className="text-[0.65rem] text-gray-500 font-medium tracking-wider uppercase">
                    Groceries Delivered
                </span>
            </div>
        </div>
    );
};

export default Logo;
