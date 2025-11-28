import React from 'react';
import { Link } from 'react-router-dom';
import { X, Home, ShoppingBag, User, Phone, Tag } from 'lucide-react';
import Logo from './Logo';

const Sidebar = ({ isOpen, onClose, user, signOut }) => {
    return (
        <div className={`fixed inset-0 z-50 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="relative w-64 max-w-xs bg-white h-full shadow-xl flex flex-col">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-primary-50">
                    <Logo />
                    <button onClick={onClose} className="text-gray-500 hover:text-red-500">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-4">
                    <nav className="px-2 space-y-1">
                        <Link
                            to="/"
                            className="flex items-center px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-md transition-colors"
                            onClick={onClose}
                        >
                            <Home size={20} className="mr-3" />
                            Home
                        </Link>
                        <Link
                            to="/shop"
                            className="flex items-center px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-md transition-colors"
                            onClick={onClose}
                        >
                            <ShoppingBag size={20} className="mr-3" />
                            Shop All
                        </Link>
                        <Link
                            to="/shop?deals=true"
                            className="flex items-center px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-md transition-colors"
                            onClick={onClose}
                        >
                            <Tag size={20} className="mr-3" />
                            Best Deals
                        </Link>
                        <Link
                            to="/contact"
                            className="flex items-center px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-md transition-colors"
                            onClick={onClose}
                        >
                            <Phone size={20} className="mr-3" />
                            Contact Us
                        </Link>
                    </nav>

                    <div className="mt-8 px-4">
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Categories</h3>
                        <div className="space-y-1">
                            {['Vegetables', 'Fruits', 'Meat', 'Dairy', 'Snacks', 'Cleaning'].map((cat) => (
                                <Link
                                    key={cat}
                                    to={`/shop?category=${cat.toLowerCase()}`}
                                    className="block px-4 py-2 text-sm text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-md"
                                    onClick={onClose}
                                >
                                    {cat}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50">
                    {user ? (
                        <div>
                            <div className="flex items-center mb-3">
                                <div className="bg-primary-100 p-2 rounded-full text-primary-600 mr-3">
                                    <User size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">My Account</p>
                                    <p className="text-xs text-gray-500">{user.email}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => { signOut(); onClose(); }}
                                className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
                            onClick={onClose}
                        >
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
