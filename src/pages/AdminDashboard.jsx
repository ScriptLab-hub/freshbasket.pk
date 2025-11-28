import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Grid, ShoppingBag, Users } from 'lucide-react';

const AdminDashboard = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
            
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Link to="/admin/products" className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center mb-4">
                        <div className="p-3 bg-indigo-100 rounded-full text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Package size={24} />
                        </div>
                        <h3 className="ml-4 text-lg font-medium text-gray-900">Manage Products</h3>
                    </div>
                    <p className="text-gray-500 text-sm">Add, edit, or remove products from the catalog. Update prices and stock.</p>
                </Link>

                <Link to="/admin/categories" className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center mb-4">
                        <div className="p-3 bg-emerald-100 rounded-full text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <Grid size={24} />
                        </div>
                        <h3 className="ml-4 text-lg font-medium text-gray-900">Manage Categories</h3>
                    </div>
                    <p className="text-gray-500 text-sm">Create and update product categories and their images.</p>
                </Link>

                <Link to="/admin/orders" className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center mb-4">
                        <div className="p-3 bg-orange-100 rounded-full text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                            <ShoppingBag size={24} />
                        </div>
                        <h3 className="ml-4 text-lg font-medium text-gray-900">Manage Orders</h3>
                    </div>
                    <p className="text-gray-500 text-sm">View customer orders and update their delivery status.</p>
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
