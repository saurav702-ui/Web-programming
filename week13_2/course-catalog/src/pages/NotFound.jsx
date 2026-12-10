import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="not-found"><span className="section-kicker">ERROR 404</span><h1>Lost your <em>way?</em></h1><p>The page you're looking for doesn't exist or may have moved.</p><Link className="button button-primary" to="/">Return home <span>↗</span></Link></section>
}
