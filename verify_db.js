import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

// Load env vars
dotenv.config()

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase URL or Key')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function verifyCategories() {
    console.log('Fetching categories...')
    const { data, error } = await supabase
        .from('categories')
        .select('*')

    if (error) {
        console.error('Error fetching categories:', error)
        return
    }

    console.log('Categories found:', data.length)
    console.table(data)
}

verifyCategories()
