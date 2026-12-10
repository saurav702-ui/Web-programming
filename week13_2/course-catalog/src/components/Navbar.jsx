import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink className="brand" to="/" end><span className="brand-mark">S</span><span>Course<span className="brand-accent">folio</span></span></NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <span className="student-chip">WEEK 13.2 · 202537255</span>
    </header>
  )
}
