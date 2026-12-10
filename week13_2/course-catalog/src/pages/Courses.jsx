import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import courses from '../courses.js'

export default function Courses() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const categories = ['All', ...new Set(courses.map(course => course.category))]
  const filtered = useMemo(() => courses.filter(course => (category === 'All' || course.category === category) && `${course.title} ${course.instructor}`.toLowerCase().includes(search.toLowerCase())), [category, search])
  return <section className="catalog-page">
    <div className="page-intro"><span className="section-kicker">THE CATALOG</span><h1>Explore <em>courses.</em></h1><p>Browse the available courses and open any card to see its details.</p></div>
    <div className="filter-bar"><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses or instructors..." /></label><div className="filter-pills">{categories.map(item => <button key={item} className={category === item ? 'filter-pill selected' : 'filter-pill'} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
    <p className="result-count">SHOWING {filtered.length} OF {courses.length} COURSES</p>
    <div className="course-grid">{filtered.map((course, index) => <article className="course-card" key={course.id}><div className="card-top"><span className="course-number">0{index + 1}</span><span className="tag">{course.category}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="card-meta"><span>{course.credits} credits</span><span>{course.level}</span></div><div className="instructor">Instructor <strong>{course.instructor}</strong></div><Link to={`/courses/${course.id}`} className="card-link">View details <span>↗</span></Link></article>)}</div>
    {filtered.length === 0 && <div className="empty-state"><h3>No courses found</h3><p>Try another search term or category.</p><button className="button button-primary" onClick={() => { setSearch(''); setCategory('All') }}>Clear filters</button></div>}
  </section>
}
