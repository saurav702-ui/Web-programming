import { Link, useNavigate, useParams } from 'react-router-dom'
import courses from '../courses.js'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = courses.find(item => item.id === Number(id))
  if (!course) return <section className="empty-state detail-missing"><span className="section-kicker">COURSE NOT FOUND</span><h1>That course isn't here.</h1><p>The course ID {id} does not match a course in this catalog.</p><Link className="button button-primary" to="/courses">Back to courses</Link></section>
  return <section className="detail-layout"><button className="back-button" onClick={() => navigate('/courses')}>← Back to all courses</button><div className="detail-hero"><span className="section-kicker">COURSE 0{course.id} · {course.category.toUpperCase()}</span><h1>{course.title}</h1><p>{course.description}</p></div><div className="detail-card"><span className="section-kicker">COURSE OVERVIEW</span><div className="detail-facts"><div><span>Instructor</span><strong>{course.instructor}</strong></div><div><span>Credits</span><strong>{course.credits}</strong></div><div><span>Level</span><strong>{course.level}</strong></div><div><span>Course ID</span><strong>{course.id}</strong></div></div><Link className="button button-primary" to="/courses">Explore more courses <span>→</span></Link></div></section>
}
