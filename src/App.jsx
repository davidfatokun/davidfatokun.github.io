import { Link, Route, Routes } from 'react-router'
import { FiArrowLeft } from 'react-icons/fi'
import './App.css'
import Layout from './components/Layout'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'

// Navigation, routing and static HTML generation share these paths.
export const pages = [
  { path: '/', label: 'Home', Component: Home },
  { path: '/about/', label: 'About', Component: About },
  { path: '/contact/', label: 'Contact Me', Component: Contact },
]

function NotFound() {
  return (
    <section className="wrap inner-page">
      <title>Page not found | David Fatokun</title>
      <meta name="robots" content="noindex" />
      <p className="eyebrow">Error 404</p>
      <h1>
        Page not found<span className="period">.</span>
      </h1>
      <Link className="button primary" to="/">
        <FiArrowLeft aria-hidden="true" /> Back home
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <Layout pages={pages}>
      <Routes>
        {pages.map(({ path, Component }) => (
          <Route key={path} path={path} Component={Component} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
