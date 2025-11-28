import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export const useProducts = () => {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            setLoading(true)
            const [productsResult, categoriesResult] = await Promise.all([
                supabase.from('products').select('*, categories(*)'),
                supabase.from('categories').select('*')
            ])

            if (productsResult.error) throw productsResult.error
            if (categoriesResult.error) throw categoriesResult.error

            setProducts(productsResult.data)
            setCategories(categoriesResult.data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return { products, categories, loading, error, refresh: fetchData }
}
