import { Link } from 'react-router-dom'
import courses from '../courses.js'

export default function Home() {
  return <>
    <section className="hero">
      <div className="eyebrow"><span className="eyebrow-dot" /> LEARN · EXPLORE · GROW</div>
      <h1>Find a course.<br /><em>Shape your future.</em></h1>
      <p className="hero-copy">Explore a curated catalog of university courses, discover what you will learn, and find the next step in your academic journey.</p>
      <div className="hero-actions"><Link className="button button-primary" to="/courses">Explore courses <span>↗</span></Link><Link className="text-link" to="/about">About this project <span>→</span></Link></div>
      <div className="hero-note"><span className="note-line" /> A student project by Saurav Luitel</div>
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-leaf">✳</div>
    </section>
    <section className="stats-row">
      <div><strong>05</strong><span>Featured courses</span></div><div><strong>03</strong><span>Study areas</span></div><div><strong>3–2</strong><span>Credit range</span></div>
    </section>
    <section className="section-block">
      <div className="section-heading"><div><span className="section-kicker">START EXPLORING</span><h2>Featured courses</h2></div><Link className="text-link" to="/courses">View all courses <span>→</span></Link></div>
      <div className="course-grid">{courses.slice(0, 3).map((course, index) => <article className="course-card" key={course.id}><div className="card-top"><span className="course-number">0{index + 1}</span><span className="tag">{course.category}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="card-meta"><span>{course.credits} credits</span><span>{course.level}</span></div><Link to={`/courses/${course.id}`} className="card-link">Course details <span>↗</span></Link></article>)}</div>
    </section>
  </>
}
