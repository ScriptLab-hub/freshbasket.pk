import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { supabase } from '../lib/supabase'

const Checkout = () => {
    const { cart, getCartTotal, clearCart, updateQuantity, removeFromCart } = useCart()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [orderComplete, setOrderComplete] = useState(false)
    const [orderId, setOrderId] = useState(null)

    const [address, setAddress] = useState({
        fullName: '',
        street: '',
        city: '',
        postalCode: '',
        phone: ''
    })

    const [paymentMethod, setPaymentMethod] = useState('cod') // 'cod' or 'stripe'

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setAddress(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        if (cart.length === 0) {
            setError('Your cart is empty')
            setLoading(false)
            return
        }

        try {
            if (paymentMethod === 'stripe') {
                // Simulate Stripe processing delay
                await new Promise(resolve => setTimeout(resolve, 2000));
            }

            const { data, error } = await supabase.rpc('place_order', {
                order_items: cart,
                total_amount: getCartTotal(),
                shipping_address: address,
                payment_method: paymentMethod
            })

            if (error) throw error

            clearCart()
            setOrderId(data)
            setOrderComplete(true)
            // navigate('/') // Don't navigate immediately, show success message

        } catch (err) {
            console.error('Checkout error:', err)
            setError(err.message || 'Failed to place order')
        } finally {
            setLoading(false)
        }
    }

    if (orderComplete) {
        return (
            <div className="bg-white min-h-screen flex flex-col items-center justify-center px-4">
                <div className="text-center">
                    <svg className="mx-auto h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Order Placed Successfully!</h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Your order #{orderId} has been processed. {paymentMethod === 'stripe' ? 'Payment received.' : 'Please pay on delivery.'}
                    </p>
                    <div className="mt-6">
                        <button
                            onClick={() => navigate('/')}
                            className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Checkout</h1>

                <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="border-b border-gray-900/10 pb-12">
                                <h2 className="text-base font-semibold leading-7 text-gray-900">Shipping Information</h2>
                                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                                    <div className="sm:col-span-4">
                                        <label htmlFor="fullName" className="block text-sm font-medium leading-6 text-gray-900">Full Name</label>
                                        <div className="mt-2">
                                            <input type="text" name="fullName" required value={address.fullName} onChange={handleInputChange} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                                        </div>
                                    </div>

                                    <div className="col-span-full">
                                        <label htmlFor="street" className="block text-sm font-medium leading-6 text-gray-900">Street Address</label>
                                        <div className="mt-2">
                                            <input type="text" name="street" required value={address.street} onChange={handleInputChange} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                                        </div>
                                    </div>

                                    <div className="sm:col-span-2 sm:col-start-1">
                                        <label htmlFor="city" className="block text-sm font-medium leading-6 text-gray-900">City</label>
                                        <div className="mt-2">
                                            <input type="text" name="city" required value={address.city} onChange={handleInputChange} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                                        </div>
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label htmlFor="postalCode" className="block text-sm font-medium leading-6 text-gray-900">Postal Code</label>
                                        <div className="mt-2">
                                            <input type="text" name="postalCode" required value={address.postalCode} onChange={handleInputChange} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                                        </div>
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label htmlFor="phone" className="block text-sm font-medium leading-6 text-gray-900">Phone</label>
                                        <div className="mt-2">
                                            <input type="text" name="phone" required value={address.phone} onChange={handleInputChange} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-b border-gray-900/10 pb-12">
                                <h2 className="text-base font-semibold leading-7 text-gray-900">Payment Method</h2>
                                <div className="mt-6 space-y-6">
                                    <div className="flex items-center gap-x-3">
                                        <input id="cod" name="paymentMethod" type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600" />
                                        <label htmlFor="cod" className="block text-sm font-medium leading-6 text-gray-900">Cash on Delivery</label>
                                    </div>
                                    <div className="flex items-center gap-x-3">
                                        <input id="stripe" name="paymentMethod" type="radio" checked={paymentMethod === 'stripe'} onChange={() => setPaymentMethod('stripe')} className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600" />
                                        <label htmlFor="stripe" className="block text-sm font-medium leading-6 text-gray-900">Credit Card (Stripe)</label>
                                    </div>

                                    {paymentMethod === 'stripe' && (
                                        <div className="mt-4 p-4 bg-gray-50 rounded-md border border-gray-200 animate-fadeIn">
                                            <div className="grid grid-cols-1 gap-y-4">
                                                <div>
                                                    <label className="block text-xs font-medium text-gray-700">Card Number</label>
                                                    <input type="text" placeholder="4242 4242 4242 4242" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                                                </div>
                                                <div className="grid grid-cols-2 gap-x-4">
                                                    <div>
                                                        <label className="block text-xs font-medium text-gray-700">Expiry</label>
                                                        <input type="text" placeholder="MM/YY" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-medium text-gray-700">CVC</label>
                                                        <input type="text" placeholder="123" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="mt-2 text-xs text-gray-500">This is a simulation. No real payment will be processed.</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {error && <div className="text-red-500 text-sm">{error}</div>}

                            <div className="mt-6 flex items-center justify-end gap-x-6">
                                <button type="button" onClick={() => navigate('/cart')} className="text-sm font-semibold leading-6 text-gray-900">Cancel</button>
                                <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50">
                                    {loading ? (paymentMethod === 'stripe' ? 'Processing Payment...' : 'Placing Order...') : 'Place Order'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="mt-6 rounded-lg border border-gray-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 sm:px-6">
                            <h2 className="text-lg font-medium text-gray-900">Order Summary</h2>
                            <button type="button" onClick={() => navigate('/cart')} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                                Edit Cart
                            </button>
                        </div>
                        <ul role="list" className="divide-y divide-gray-200">
                            {cart.map((product) => (
                                <li key={product.id} className="flex py-6 px-4 sm:px-6">
                                    <div className="flex-shrink-0">
                                        <img src={product.image_url || 'https://via.placeholder.com/100'} alt={product.name} className="h-20 w-20 rounded-md object-cover object-center" />
                                    </div>
                                    <div className="ml-6 flex flex-1 flex-col">
                                        <div className="flex">
                                            <div className="min-w-0 flex-1">
                                                <h4 className="text-sm font-medium text-gray-700 hover:text-gray-800">{product.name}</h4>
                                            </div>
                                        </div>
                                        <div className="flex flex-1 items-end justify-between pt-2">
                                            <div className="flex items-center border border-gray-300 rounded-md">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(product.id, product.quantity - 1)}
                                                    className="p-1 text-gray-600 hover:text-gray-800 focus:outline-none"
                                                    disabled={product.quantity <= 1}
                                                >
                                                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="px-2 text-sm text-gray-900">{product.quantity}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(product.id, product.quantity + 1)}
                                                    className="p-1 text-gray-600 hover:text-gray-800 focus:outline-none"
                                                >
                                                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                    </svg>
                                                </button>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <p className="text-sm font-medium text-gray-900">PKR {product.price * product.quantity}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(product.id)}
                                                    className="mt-1 text-xs text-red-600 hover:text-red-500"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                            <div className="flex items-center justify-between">
                                <dt className="text-base font-medium text-gray-900">Total</dt>
                                <dd className="text-base font-medium text-gray-900">PKR {getCartTotal()}</dd>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout
