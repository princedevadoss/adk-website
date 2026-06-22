import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'

const menuItems = [
  { label: 'Home', id: 'home', icon: 'home' },
  { label: 'About Us', id: 'about', icon: 'groups' },
  { label: 'Products', id: 'products', icon: 'inventory_2' },
  { label: 'Contact Us', id: 'contact', icon: 'call' },
]

// `variant="back"` renders the Product-Details style bar (back button + search).
export default function Header({ variant = 'home' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)

  // Track scroll so the home header can be transparent over the sky, then
  // settle into a solid sky-blue once content scrolls underneath it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu on outside click or Escape.
  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const goToSection = (id) => {
    setOpen(false)

    // "Home" restarts the 3D intro and shows the initial content.
    if (id === 'home') {
      navigate('/')
      if (location.pathname === '/') window.dispatchEvent(new Event('intro:home'))
      return
    }

    // "About Us" lives inside the 3D canvas intro (deep-linkable at /#about).
    if (id === 'about') {
      navigate('/#about')
      if (location.pathname === '/') window.dispatchEvent(new Event('intro:about'))
      return
    }

    // Other sections: release the scroll-locked ship intro, then scroll.
    window.dispatchEvent(new Event('intro:release'))
    if (location.pathname === '/') {
      // Wait a tick so the page is unlocked before scrolling.
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
      )
    } else {
      // Navigate home first; Home reads the hash and scrolls.
      navigate(`/#${id}`)
    }
  }

  const NavMenu = ({ dark = false }) => (
    <div className="relative" ref={menuRef}>
      <button
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={
          dark
            ? 'text-white w-10 h-10 flex items-center justify-center rounded-full bg-white/10 jiggle-hover transition-colors duration-300'
            : 'text-primary hover:text-primary-container w-10 h-10 flex items-center justify-center rounded-full bg-surface jiggle-hover transition-colors duration-300'
        }
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>

      {open && (
        <nav className="animate-drop absolute left-0 mt-sm w-56 bg-surface rounded-xl neo-raised p-sm flex flex-col gap-xs z-50">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => goToSection(item.id)}
              className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface hover:text-primary neo-surface-transition jiggle-hover text-left font-label-md text-label-md"
            >
              <span className="w-9 h-9 rounded-full bg-surface neo-inset flex items-center justify-center shrink-0">
                <Icon name={item.icon} className="text-primary text-[20px]" />
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  )

  if (variant === 'back') {
    return (
      <header className="w-full px-gutter py-md flex justify-between items-center neo-raised bg-surface z-50 sticky top-0">
        <div className="flex items-center gap-sm">
          <button
            onClick={() => navigate('/#products')}
            aria-label="Back to products"
            className="p-2 rounded-full neo-raised neo-interactive bg-surface text-primary flex items-center justify-center"
          >
            <Icon name="arrow_back" />
          </button>
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
            ADK INTERNATIONAL
          </Link>
        </div>
        <NavMenu />
      </header>
    )
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-500 ${
        scrolled ? 'bg-[#bcdcf7] shadow-[0_2px_16px_rgba(11,86,208,0.12)]' : 'bg-transparent'
      }`}
    >
      {/* Soft top scrim keeps the wordmark legible over the sky/ship while transparent */}
      {!scrolled && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 to-transparent" />
      )}
      <div className="relative flex justify-between items-center px-gutter py-md w-full max-w-7xl mx-auto">
        <NavMenu dark={!scrolled} />
        <Link
          to="/"
          className={`font-headline-md text-headline-md font-bold tracking-tight transition-colors duration-500 ${
            scrolled ? 'text-primary' : 'text-white drop-shadow-md'
          }`}
        >
          ADK INTERNATIONAL
        </Link>
        {/* Spacer to keep the title centered now that the account icon is removed. */}
        <div className="w-10 h-10" aria-hidden="true" />
      </div>
    </header>
  )
}
