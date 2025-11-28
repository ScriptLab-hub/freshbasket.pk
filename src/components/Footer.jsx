import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand Info */}
                    <div>
                        <Logo className="mb-4" />
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Daily Groceries Delivered Fresh to Your Doorstep. We source the best quality products for your family.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-gray-900 font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-500 hover:text-primary-600 text-sm">Home</Link></li>
                            <li><Link to="/shop" className="text-gray-500 hover:text-primary-600 text-sm">Shop</Link></li>
                            <li><Link to="/about" className="text-gray-500 hover:text-primary-600 text-sm">About Us</Link></li>
                            <li><Link to="/contact" className="text-gray-500 hover:text-primary-600 text-sm">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-gray-900 font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2">
                            <li><Link to="/shop?category=vegetables" className="text-gray-500 hover:text-primary-600 text-sm">Fresh Vegetables</Link></li>
                            <li><Link to="/shop?category=fruits" className="text-gray-500 hover:text-primary-600 text-sm">Fruits</Link></li>
                            <li><Link to="/shop?category=meat" className="text-gray-500 hover:text-primary-600 text-sm">Meat & Poultry</Link></li>
                            <li><Link to="/shop?category=dairy" className="text-gray-500 hover:text-primary-600 text-sm">Dairy & Eggs</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-gray-900 font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-primary-600 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-500 text-sm">123 Market Street, Karachi, Pakistan</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-primary-600 flex-shrink-0" />
                                <span className="text-gray-500 text-sm">+92 300 1234567</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-primary-600 flex-shrink-0" />
                                <span className="text-gray-500 text-sm">support@freshbasket.pk</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} FreshBasket.pk. All rights reserved.
                    </p>
                    <div className="mt-4 md:mt-0">
                        {/* Payment icons could go here */}
                        <span className="text-gray-400 text-xs">Cash on Delivery Available</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
