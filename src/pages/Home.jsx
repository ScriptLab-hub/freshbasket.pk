import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import HeroSection from '../components/HeroSection';
import CategoryCard from '../components/CategoryCard';
import { Truck, ShieldCheck, Tag } from 'lucide-react';

// Images are now in public/assets, referenced by string path
const Home = () => {
    const { products, categories, loading, error } = useProducts();

    // Map categories to local images
    const getCategoryImage = (slug) => {
        const images = {
            vegetables: '/assets/fresh_products.jpg',
            fruits: '/assets/fresh_products.jpg',
            meat: '/assets/seasonal_special.jpg',
            dairy: '/assets/daily_essentials.jpg',
            snacks: '/assets/snacks_beverages.jpg',
            cleaning: '/assets/household_cleaning.jpg',
        };
        const resolvedImage = images[slug] || 'https://via.placeholder.com/150';
        return resolvedImage;
    };

    if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
    if (error) return <div className="p-4 text-red-500 text-center">Error loading products: {error}</div>;

    const featuredProducts = products.slice(0, 8); // Show first 8 products as featured

    return (
        <div className="bg-white">
            <HeroSection />

            {/* Top Categories */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
                        <Link to="/shop" className="text-primary-600 hover:text-primary-700 font-medium text-sm">View All</Link>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
                        {categories.map((cat) => {
                            // Ensure we don't use empty string from DB
                            const dbImage = (cat.image_url && cat.image_url.trim() !== '') ? cat.image_url : null;
                            const finalImage = dbImage || getCategoryImage(cat.slug);

                            console.log(`Rendering Category: ${cat.name}, Slug: ${cat.slug}, Image: ${finalImage}`);

                            return (
                                <CategoryCard
                                    key={cat.id}
                                    name={cat.name}
                                    slug={cat.slug}
                                    image={finalImage}
                                />
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Best Deals / Featured Products */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Best Deals</h2>
                        <Link to="/shop" className="text-primary-600 hover:text-primary-700 font-medium text-sm">View All</Link>
                    </div>

                    {featuredProducts.length === 0 ? (
                        <p className="text-gray-500 text-center py-10">No products found. Please check back later.</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose FreshBasket?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center text-center p-6 bg-primary-50 rounded-xl">
                            <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-primary-600">
                                <Truck size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Delivery</h3>
                            <p className="text-gray-500">Get your groceries delivered to your doorstep in as little as 30 minutes.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-secondary-50 rounded-xl">
                            <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-secondary-600">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Guarantee</h3>
                            <p className="text-gray-500">We ensure that all our products are fresh and of the highest quality.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-xl">
                            <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-gray-600">
                                <Tag size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Affordable Prices</h3>
                            <p className="text-gray-500">Enjoy the best prices on all your daily essentials without compromising quality.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
