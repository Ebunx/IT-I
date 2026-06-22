"use client"

import RelatedProducts from '@/app/components/RelatedProducts'
import { useCart } from '@/app/context/CartContext'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const page = () => {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const { addToCart } = useCart()

  useEffect(() => {
    async function getProduct() {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`, { cache: 'force-cache' })
      const data = await res.json()
      setProduct(data)
    }
    if (id) {
      getProduct()
    }
  }, [id])

  if (!product) return <p className='p-8 text-center'>loading...</p>

  return (
    <div className='bg-gray-100'>
      <div className='max-w-6xl mx-auto px-4 py-10'>
        <div className='bg-white rounded-lg shadow p-6 flex flex-col lg:flex-row gap-6'>
          <div className='lg:w-1/2 flex items-center justify-center'>
            <img src={product.image} alt={product.title} className='max-h-96 object-contain' />
          </div>

          <div className='lg:w-1/2 flex flex-col'>
            <h1 className='text-2xl font-bold mb-4'>{product.title}</h1>
            <div className='mb-4'>
              <span className='inline-block bg-blue-500 text-white text-sm rounded-full px-3 py-1'>₦{product.price}</span>
            </div>

            <p className='text-gray-700 mb-6'>{product.description}</p>

            <div className='mt-auto'>
              <button
                onClick={() => addToCart(product)}
                className='w-full md:w-auto bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700'
              >
                + Add to cart
              </button>
            </div>
          </div>
        </div>

        <div className='mt-12'>
          <h2 className='text-xl font-bold mb-4'>Related Products</h2>
          <RelatedProducts />
        </div>
      </div>
    </div>
  )
}

export default page