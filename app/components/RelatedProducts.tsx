
"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

type product={
    id:string,
    image:string,
    price:string,
    title:string
}

const RelatedProducts = () => {
      const [products, setProducts] = useState([])
    
        useEffect(() => {
            fetch('https://fakestoreapi.com/products')
                .then(res => res.json())
                .then(json => setProducts(json))
                .catch(err => console.log(err))
        }, [])
  return (
    
      <div className='col-span-2 overflow-x-auto'>
                    <div className='flex gap-4 w-max '>
                        {products.slice(5, 15).map((product:product, index) => (
                             <Link href={`/product/${product.id}`}>
                            <div
                                key={index}
                                className='bg-white    w-[260px] flex-shrink-0 hover:border-blue-400 rounded-md  p-3 flex flex-col items-center gap-2'
                            >
                                <div className='w-full h-[120px] flex items-center justify-center'>
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className='max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-110'
                                    />
                                </div>
                                <p className='text-xs text-center line-clamp-2 w-full'>{product.title}</p>
                            </div>
                            </Link>
                        ))}
                    </div>
                </div>
  )
}

export default RelatedProducts