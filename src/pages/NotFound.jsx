import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page container page--short">
      <p className="eyebrow">erro 404</p>
      <h1 className="display-1">Ops<span className="accent-dot">.</span></h1>
      <p className="lead">Essa página não existe, ou mudou de lugar.</p>
      <Link to="/" className="link-arrow">voltar ao início <span aria-hidden="true">→</span></Link>
    </section>
  )
}
