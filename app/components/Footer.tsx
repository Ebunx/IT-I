import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-200 mt-12'>
      <div className='max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
        <div>
          <div className='flex items-center gap-3 mb-4'>
            <div className='h-10 w-10 flex items-center justify-center rounded-full bg-blue-600 text-white'>
              🛍️
            </div>
            <div>
              <p className='font-bold text-lg'>ACME STORE</p>
              <p className='text-sm text-gray-400'>Quality products, delivered fast.</p>
            </div>
          </div>
          <p className='text-sm text-gray-400'>
            Sign up to receive updates and exclusive offers.
          </p>
        </div>

        <div className='flex flex-col'>
          <h4 className='font-semibold mb-3'>Quick Links</h4>
          <nav className='flex flex-col gap-2 text-sm text-gray-400'>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/shipping">Shipping & Returns</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/faq">FAQ</Link>
          </nav>
        </div>

        <div>
          <h4 className='font-semibold mb-3'>Contact</h4>
          <p className='text-sm text-gray-400'>support@acme.example</p>
          <p className='text-sm text-gray-400 mt-2'>Follow us</p>
          <div className='flex items-center gap-3 mt-3'>
            <a href='#' className='w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white'>F</a>
            <a href='#' className='w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white'>T</a>
            <a href='#' className='w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white'>I</a>
          </div>
        </div>
      </div>

      <div className='border-t border-gray-800'>
        <div className='max-w-7xl mx-auto px-4 py-4 text-center text-gray-500 text-sm'>
          © 2023-2026 ACME, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer