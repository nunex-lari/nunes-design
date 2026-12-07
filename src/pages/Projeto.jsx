import { Link, useParams } from 'react-router-dom'
import Reveal, { SplitTitle } from '../components/Reveal'
import { Polaroid, ProjectArt, Tag } from '../components/Collage'
import { getProjeto, projetos } from '../data/projects'
import { whatsappLink } from '../data/site'
import NotFound from './NotFound'

export default function Projeto() {
  const { slug } = useParams()
  const p = getProjeto(slug)
  if (!p) return <NotFound />

  const idx = projetos.indexOf(p)
  const next = projetos[(idx + 1) % projetos.length]

  return (
    <article className="case">
      <header className="container case__head">
        <Link to="/projetos" className="link-back">
          <span aria-hidden="true">←</span> projetos
        </Link>
        <Tag color="faisca" tilt={-3}>{p.categoria}</Tag>
        <SplitTitle className="display-1 case__title" text={p.titulo} accent="." />
        <Reveal as="p" className="lead case__summary" delay={0.4}>
          {p.resumo}
        </Reveal>
        <Reveal as="dl" className="case__meta" delay={0.5}>
          <div><dt>cliente</dt><dd>{p.cliente}</dd></div>
          <div><dt>ano</dt><dd>{p.ano}</dd></div>
          <div><dt>categoria</dt><dd>{p.categoria}</dd></div>
          <div><dt>entregas</dt><dd>{p.entregas.join(', ')}</dd></div>
        </Reveal>
      </header>

      <Reveal className="container case__cover">
        <ProjectArt projeto={p} variant={idx} ratio="16 / 9" />
      </Reveal>

      <section className="container case__block">
        <Reveal as="h2" className="case__h">
          <span>01</span> O desafio
        </Reveal>
        <Reveal as="p" className="case__p" delay={0.1}>{p.desafio}</Reveal>
      </section>

      <div className="container case__gallery case__gallery--two">
        <Reveal><Polaroid tilt={-2}><ProjectArt projeto={p} variant={idx + 1} ratio="4 / 5" /></Polaroid></Reveal>
        <Reveal delay={0.1}><Polaroid tilt={2} tape={false}><ProjectArt projeto={p} variant={idx + 2} ratio="4 / 5" /></Polaroid></Reveal>
      </div>

      <section className="container case__block">
        <Reveal as="h2" className="case__h">
          <span>02</span> O processo
        </Reveal>
        <Reveal as="p" className="case__p" delay={0.1}>{p.processo}</Reveal>
      </section>

      <Reveal className="container case__cover">
        <ProjectArt projeto={p} variant={idx + 2} ratio="21 / 9" />
      </Reveal>

      <section className="container case__block">
        <Reveal as="h2" className="case__h">
          <span>03</span> O resultado
        </Reveal>
        <Reveal as="p" className="case__p" delay={0.1}>{p.resultado}</Reveal>
        <Reveal delay={0.2}>
          <a className="btn btn--garrafa" href={whatsappLink(`Olá! Vi o projeto ${p.titulo} e quero algo assim para a minha marca.`)} target="_blank" rel="noreferrer">
            quero um projeto assim
          </a>
        </Reveal>
      </section>

      <Link to={`/projetos/${next.slug}`} className="next">
        <div className="container next__inner">
          <span className="eyebrow">próximo projeto</span>
          <span className="next__title">
            <span>{next.titulo}<span className="accent-dot">.</span></span> <span className="next__arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  )
}
