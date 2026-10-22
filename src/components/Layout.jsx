import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { useEffect } from 'react'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Home page: no padding-top so hero is full-screen behind transparent navbar
  const isHome = pathname === '/'

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className={`flex-1 ${isHome ? '' : 'pt-[60px]'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
