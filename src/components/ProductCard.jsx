import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Plus } from 'lucide-react'

const ProductCard = ({ product }) => {
    const { addToCart } = useCart()

    const handleAddToCart = (e) => {
        e.preventDefault()
        addToCart(product)
        // Optional: Add toast notification here
    }

    return (
        <div className="group relative bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
            {/* Discount Badge (Mock) */}
            {product.is_featured && (
                <div className="absolute top-4 left-4 z-10 bg-secondary-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    Best Seller
                </div>
            )}

            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-xl bg-gray-100 lg:aspect-none group-hover:opacity-90 lg:h-64 relative">
                <img
                    src={product.image_url || 'https://via.placeholder.com/300'}
                    alt={product.name}
                    className="h-full w-full object-cover object-center lg:h-full lg:w-full transition-transform duration-500 group-hover:scale-105"
                />

                {/* Quick Add Button */}
                <button
                    onClick={handleAddToCart}
                    className="absolute bottom-3 right-3 bg-white text-primary-600 p-2 rounded-full shadow-md hover:bg-primary-600 hover:text-white transition-colors z-20"
                >
                    <Plus size={20} />
                </button>
            </div>

            <div className="mt-4 flex flex-col flex-grow">
                <div className="flex-grow">
                    <p className="text-xs text-gray-500 mb-1">{product.categories?.name}</p>
                    <h3 className="text-sm font-bold text-gray-900 line-clamp-2">
                        <Link to={`/product/${product.id}`}>
                            <span aria-hidden="true" className="absolute inset-0" />
                            {product.name}
                        </Link>
                    </h3>
                </div>

                <div className="mt-2 flex items-center justify-between">
                    <p className="text-lg font-bold text-primary-700">PKR {product.price}</p>
                    {/* <p className="text-xs text-gray-400 line-through">PKR {product.price * 1.2}</p> */}
                </div>
            </div>
        </div>
    )
}

export default ProductCard
