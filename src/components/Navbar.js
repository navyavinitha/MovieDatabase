import {useState} from 'react'
import {NavLink, useHistory} from 'react-router-dom'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const history = useHistory()

  const handleSubmit = e => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    history.push(`/search/${encodeURIComponent(trimmed)}`)
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="reel-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <circle
                cx="12"
                cy="12"
                r="10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="12" cy="6.5" r="1.6" fill="currentColor" />
              <circle cx="17" cy="10.5" r="1.6" fill="currentColor" />
              <circle cx="15" cy="16.5" r="1.6" fill="currentColor" />
              <circle cx="9" cy="16.5" r="1.6" fill="currentColor" />
              <circle cx="7" cy="10.5" r="1.6" fill="currentColor" />
            </svg>
          </span>
          <NavLink to="/" className="brand-link">
            <h1 className="brand-title">movieDB</h1>
          </NavLink>
        </div>

        <nav className="navbar-links" aria-label="Primary">
          <NavLink exact to="/" activeClassName="active" className="nav-link">
            <h1 className="brand-title">Popular</h1>
          </NavLink>
          <NavLink
            to="/top-rated"
            activeClassName="active"
            className="nav-link"
          >
            Top Rated
          </NavLink>
          <NavLink to="/upcoming" activeClassName="active" className="nav-link">
            Upcoming
          </NavLink>
        </nav>

        <form className="navbar-search" onSubmit={handleSubmit} role="search">
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search movies"
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </header>
  )
}

export default Navbar
