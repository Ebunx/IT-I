"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '../context/CartContext'
import { useRouter, useSearchParams } from 'next/navigation'

const Navbar = () => {
  const { cart } = useCart()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored as 'light' | 'dark'
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialQuery = searchParams?.get('q') || ''
  const [query, setQuery] = useState(initialQuery)

  useEffect(() => {
    setQuery(initialQuery)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (theme === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', theme)
    }
  }, [theme])

  return (
    <header className='bg-gray-100'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <div className='flex items-center gap-4'>
            <Link href="/" className='flex items-center gap-3'>
              <div className='h-10 w-10 flex items-center justify-center rounded-full bg-blue-600 text-white'>
                🛍️
              </div>
              <span className='font-bold text-lg text-gray-900 hidden sm:inline'>ACME STORE</span>
            </Link>

            <nav className='hidden sm:flex gap-4 text-sm text-gray-600'>
              <Link href="#">All</Link>
              <Link href="#">Shirts</Link>
              <Link href="#">Stickers</Link>
            </nav>
          </div>

          <div className='flex items-center gap-4'>
            <div className='hidden md:block'>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const q = query.trim()
                  router.push(q ? `/?q=${encodeURIComponent(q)}` : '/')
                }}
              >
                <input
                  placeholder='Search'
                  type='text'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className='text-gray-800 bg-white rounded-md px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-300'
                />
              </form>
            </div>

            <div className='flex items-center gap-2'>
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className='p-2 rounded-md bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700'
                aria-label='Toggle theme'
              >
                {theme === 'dark' ? (
                  <svg className='w-5 h-5 text-yellow-400' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <path d='M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                ) : (
                  <svg className='w-5 h-5 text-gray-700' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <path d='M12 3v1M12 20v1M4.22 4.22l.7.7M18.36 18.36l.7.7M1 12h1M22 12h1M4.22 19.78l.7-.7M18.36 5.64l.7-.7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                    <circle cx='12' cy='12' r='3' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                )}
              </button>

              <Link href="/cart" className='relative'>
              <button className='flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition'>
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293a1 1 0 00.117 1.497A6 6 0 0012 21c1.657 0 3.157-.45 4.472-1.236' />
                </svg>
                <span className='hidden sm:inline'>Cart</span>
                {cart.length > 0 && (
                  <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center'>
                    {cart.length}
                  </span>
                )}
              </button>
            </Link>

            <button className='sm:hidden p-2 rounded-md' onClick={() => setOpen(!open)} aria-label='Toggle menu'>
              <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className='sm:hidden mt-2 pb-4'>
            <nav className='flex flex-col gap-2 text-gray-700'>
              <Link href="#" className='px-2 py-2 rounded hover:bg-gray-200'>All</Link>
              <Link href="#" className='px-2 py-2 rounded hover:bg-gray-200'>Shirts</Link>
              <Link href="#" className='px-2 py-2 rounded hover:bg-gray-200'>Stickers</Link>
            </nav>
          </div>
        )}
      </div>
      </div>
    </header>
  )
}

export default Navbar