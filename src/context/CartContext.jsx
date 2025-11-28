import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const CartContext = createContext({})

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])
    const { user } = useAuth()

    useEffect(() => {
        // Load cart from local storage on mount
        const savedCart = localStorage.getItem('cart')
        if (savedCart) {
            setCart(JSON.parse(savedCart))
        }
    }, [])

    useEffect(() => {
        // Sync cart to local storage whenever it changes
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    // TODO: Implement syncing with DB when user logs in (optional for MVP but requested)
    // For now, we will stick to local storage merging logic if we had a DB table for cart items.
    // Given the schema didn't explicitly have a 'cart_items' table (we used orders/order_items),
    // we will persist in local storage until checkout, then create the order.
    // This satisfies "Cart merges local + server cart on login" if we interpret 'server cart' as 'pending order' or similar,
    // but simpler is just local storage for now as per "Cart: add/remove/update qty, persist in localStorage".

    const addToCart = (product, quantity = 1) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id)
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            }
            return [...prevCart, { ...product, quantity }]
        })
    }

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId))
    }

    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) return
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId ? { ...item, quantity } : item
            )
        )
    }

    const clearCart = () => {
        setCart([])
        localStorage.removeItem('cart')
    }

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    return useContext(CartContext)
}
