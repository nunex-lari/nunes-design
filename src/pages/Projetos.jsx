import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal, { SplitTitle } from '../components/Reveal'
import { Polaroid, ProjectCover } from '../components/Collage'
import { categorias, projetos } from '../data/projects'

export default function Projetos() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = filtro === 'Todos' ? projetos : projetos.filter((p) => p.categoria === filtro)

  return (
    <section className="page container">
      <div className="page__head">
        <p className="eyebrow">portfólio</p>
        <SplitTitle className="display-1" text="Projetos" accent="." />
        <sup className="page__count">{String(projetos.length).padStart(2, '0')}</sup>
      </div>

      <Reveal className="filters" role="group" aria-label="Filtrar por categoria">
        {['Todos', ...categorias].map((c) => (
          <button
            key={c}
            className={`chip ${filtro === c ? 'chip--on' : ''}`}
            aria-pressed={filtro === c}
            onClick={() => setFiltro(c)}
          >
            {c.toLowerCase()}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {lista.map((p, i) => (
            <motion.article
              layout
              key={p.slug}
              className="card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <Link to={`/projetos/${p.slug}`} className="card__link">
                <Polaroid tilt={i % 2 ? 1.5 : -1.5} tape={i % 2 === 0}>
                  <ProjectCover projeto={p} variant={projetos.indexOf(p)} />
                </Polaroid>
                <div className="card__meta">
                  <h2 className="card__title">{p.titulo}</h2>
                  <span className="card__info">
                    {p.categoria.toLowerCase()} · {p.ano}
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
