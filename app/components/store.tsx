"use client"

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import RelatedProducts from './RelatedProducts'
import { useCart } from '../context/CartContext'
import { useSearchParams, useRouter } from 'next/navigation'

const Store = () => {
    const [products, setProducts] = useState<any[]>([])
    const { addToCart } = useCart()
    const [categories, setCategories] = useState<string[]>([])
    const searchParams = useSearchParams()
    const router = useRouter()
    const q = searchParams?.get('q') || ''
    const [selectedCategory, setSelectedCategory] = useState<string>('all')

    useEffect(() => {
        const catUrl = 'https://fakestoreapi.com/products/categories'
        fetch(catUrl)
            .then((r) => r.json())
            .then((data) => setCategories(data))
            .catch(() => setCategories([]))
    }, [])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(json => setProducts(json))
            .catch(err => console.log(err))
    }, [])

    const query = q.toLowerCase()

    const filtered = products
        .filter((p) => (selectedCategory === 'all' ? true : p.category === selectedCategory))
        .filter((p) => (query ? p.title.toLowerCase().includes(query) : true))

    const display = filtered.slice(0, 12)

    return (
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6'>
                <div className='flex items-center gap-3'>
                    <span className='text-sm font-medium'>Filter:</span>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className='rounded-md border px-3 py-2 text-sm'
                    >
                        <option value='all'>All</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>

                <div className='w-full sm:w-1/3'>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault()
                            const form = e.currentTarget as HTMLFormElement
                            const input = form.querySelector('input') as HTMLInputElement
                            const v = input?.value?.trim()
                            router.push(v ? `/?q=${encodeURIComponent(v)}` : '/')
                        }}
                    >
                        <input
                            defaultValue={q}
                            placeholder='Search products...'
                            className='w-full rounded-md border px-3 py-2 text-sm'
                        />
                    </form>
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {display.map((p: any) => (
                    <div key={p.id} className='bg-white rounded-lg shadow p-4 flex flex-col'>
                        <Link href={`/product/${p.id}`} className='flex-1 flex items-center justify-center'>
                            <img src={p.image} alt={p.title} className='max-h-40 object-contain' />
                        </Link>
                        <div className='mt-4'>
                            <h3 className='text-sm font-semibold text-gray-800 line-clamp-2'>{p.title}</h3>
                            <div className='mt-2 flex items-center justify-between'>
                                <span className='font-bold text-gray-900'>₦{p.price.toLocaleString()}</span>
                                <button
                                    onClick={() => addToCart(p)}
                                    className='bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm'
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className='mt-12'>
                <RelatedProducts />
            </div>
        </div>
    )
}

export default Store