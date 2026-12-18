import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useMatch } from 'react-router'
import { FiMail, FiMoon, FiSun } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import portrait from '../../assets/images/MyPic.png'
import './index.css'

function syncThemeColor() {
  const color = getComputedStyle(document.documentElement).backgroundColor
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
}

function ThemeButton() {
  useEffect(syncThemeColor, [])

  function toggleTheme() {
    const dark = document.documentElement.dataset.theme === 'dark'
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    syncThemeColor()
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // The theme still works when the browser blocks persistent storage.
    }
  }

  return (
    <button className="icon-button" aria-label="Toggle color theme" onClick={toggleTheme}>
      <FiSun className="sun" />
      <FiMoon className="moon" />
    </button>
  )
}

function Header({ pages }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" to="/" aria-label="David Fatokun home">
          DF.
        </Link>
        <nav aria-label="Main">
          {pages.map(({ path, label }) => (
            <NavLink key={path} to={path} end={path === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <ThemeButton />
      </div>
    </header>
  )
}

export function SocialLinks({ labelPrefix = '' }) {
  return (
    <div className="socials">
      <a href="https://github.com/davidfatokun" aria-label={labelPrefix + 'GitHub'}>
        <FaGithub />
      </a>
      <a href="https://www.linkedin.com/in/davidfatokun/" aria-label={labelPrefix + 'LinkedIn'}>
        <FaLinkedin />
      </a>
      <Link to="/contact/" aria-label="Contact David Fatokun">
        <FiMail />
      </Link>
    </div>
  )
}

export default function Layout({ pages, children }) {
  const { pathname } = useLocation()
  const isContact = useMatch('/contact')
  const previous = useRef(pathname)
  useEffect(() => {
    if (previous.current !== pathname) {
      document.getElementById('main').focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previous.current = pathname
    }
  }, [pathname])

  return (
    <>
      <meta
        property="og:image"
        content={new URL(portrait, 'https://davidfatokun.github.io').href}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header pages={pages} />
      <div key={pathname} className="page-loader" aria-hidden="true" />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      {pathname !== '/' && !isContact && (
        <footer className="wrap">
          <span>© David Fatokun</span>
          <SocialLinks />
        </footer>
      )}
    </>
  )
}
