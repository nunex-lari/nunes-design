import foto from '../assets/larissa.webp'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Reveal, { SplitTitle } from '../components/Reveal'
import Stamp from '../components/Stamp'
import LogoMotion from '../components/LogoMotion'
import Marquee from '../components/Marquee'
import { Polaroid, ProjectCover, Tag, Wave } from '../components/Collage'
import { categorias, projetos } from '../data/projects'
import { whatsappLink } from '../data/site'
import CTA from '../components/CTA'
import Servicos from '../components/Servicos'

const etapas = [
  { n: '01', t: 'Escuta', d: 'Uma conversa para entender a sua marca, o seu público e o que ela precisa comunicar.' },
  { n: '02', t: 'Direção', d: 'Pesquisa e conceito. Você recebe um caminho claro antes de qualquer arte final.' },
  { n: '03', t: 'Criação', d: 'Desenvolvimento das peças com rodadas de ajuste combinadas desde o início.' },
  { n: '04', t: 'Entrega', d: 'Arquivos organizados, guia de uso e o que foi combinado, no prazo combinado.' },
]

function ProjectRow({ projeto, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Parallax só em telas largas: no celular a imagem fica parada, colada ao texto.
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 821px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 821px)')
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const y = useTransform(scrollYProgress, [0, 1], wide ? [60, -60] : [0, 0])
  const reverse = index % 2 === 1

  return (
    <article ref={ref} className={`work ${reverse ? 'work--reverse' : ''}`}>
      <Link to={`/projetos/${projeto.slug}`} className="work__media" aria-label={`Ver projeto ${projeto.titulo}`}>
        <motion.div style={{ y }}>
          <Polaroid tilt={reverse ? 2 : -2}>
            <ProjectCover projeto={projeto} variant={index} />
          </Polaroid>
        </motion.div>
      </Link>
      <Reveal className="work__text">
        <span className="work__num">{String(index + 1).padStart(2, '0')}</span>
        <Tag color={projeto.cor === 'faisca' ? 'garrafa' : 'faisca'} tilt={reverse ? 3 : -3}>
          {projeto.categoria}
        </Tag>
        <h3 className="work__title">
          <Link to={`/projetos/${projeto.slug}`}>{projeto.titulo}</Link>
        </h3>
        <p className="work__summary">{projeto.resumo}</p>
        <Link to={`/projetos/${projeto.slug}`} className="link-arrow">
          ver projeto <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
    </article>
  )
}

export default function Home() {
  return (
    <>
      {/* ABERTURA: só o logo animado, centralizado */}
      <section className="intro" aria-label="Nunes Design">
        <LogoMotion className="intro__logo" delay={300} />
        <a
          className="intro__cue"
          href="#inicio"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <span>role para baixo</span>
          <svg viewBox="0 0 16 24" aria-hidden="true"><path d="M8 2v18M2 14l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </a>
      </section>

      {/* HERO */}
      <section className="hero" id="inicio">
        <div className="container hero__inner">
          <motion.p
            className="eyebrow hero__eyebrow"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            nunes design — identidade visual &amp; design gráfico
          </motion.p>
          <SplitTitle className="hero__title" text="Design com personalidade, escuta e direção" accent="." delay={0.25} inView />
          <div className="hero__foot">
            <Reveal delay={0.6} y={20} className="hero__lead">
              <p>
                Crio marcas e peças sob medida para negócios que querem ser lembrados. Bonito, funcional e entregue
                do jeito que foi combinado.
              </p>
              <div className="hero__ctas">
                <a className="btn btn--faisca" href={whatsappLink()} target="_blank" rel="noreferrer">
                  pedir orçamento
                </a>
                <Link className="btn btn--ghost-light" to="/projetos">
                  ver projetos
                </Link>
              </div>
            </Reveal>
            <Stamp className="hero__stamp" size={150} />
          </div>
        </div>
      </section>
      <Wave from="garrafa" band="faisca" to="creme" />

      <Marquee items={categorias.map((c) => c.toLowerCase())} />

      {/* PROJETOS */}
      <section className="section container" aria-labelledby="t-projetos">
        <div className="section__head">
          <Reveal as="h2" id="t-projetos" className="display-2">
            Projetos <em>selecionados</em>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/projetos" className="link-arrow">
              todos os projetos <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <div className="works">
          {projetos.slice(0, 3).map((p, i) => (
            <ProjectRow key={p.slug} projeto={p} index={i} />
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section className="about" aria-labelledby="t-sobre">
        <div className="container about__inner">
          <Reveal className="about__photo">
            <Polaroid tilt={3}>
              <img className="photo" src={foto} alt="Larissa, designer da Nunes Design" width="800" height="1000" />
            </Polaroid>
            <Tag color="faisca" tilt={-6} className="about__tag">
              oi, eu sou a Larissa
            </Tag>
          </Reveal>
          <div className="about__text">
            <Reveal as="p" className="eyebrow">sobre</Reveal>
            <Reveal as="h2" id="t-sobre" className="display-2" delay={0.05}>
              O ponto final no nome é <em>postura</em>.
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">
                A Nunes Design é o meu jeito de fazer design: com personalidade, escuta e direção. Com cada cliente, o
                ponto de partida é entender a sua marca e o que ela precisa comunicar.
              </p>
              <p>
                Cada projeto tem estilo próprio, mas o compromisso é sempre o mesmo: clareza, segurança e entrega do
                que foi combinado.
              </p>
              <Link to="/sobre" className="link-arrow link-arrow--light">
                minha trajetória <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Servicos />

      {/* PROCESSO */}
      <section className="section container" aria-labelledby="t-processo">
        <div className="section__head">
          <Reveal as="h2" id="t-processo" className="display-2">
            Como <em>trabalho</em>
          </Reveal>
        </div>
        <ol className="steps">
          {etapas.map((e, i) => (
            <Reveal as="li" key={e.n} className="step" delay={i * 0.08}>
              <span className="step__n">{e.n}</span>
              <h3 className="step__t">{e.t}</h3>
              <p>{e.d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <CTA />
    </>
  )
}
