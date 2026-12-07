import foto from '../assets/larissa.webp'
import Reveal, { SplitTitle } from '../components/Reveal'
import { Polaroid, Tag } from '../components/Collage'
import Stamp from '../components/Stamp'
import CTA from '../components/CTA'
import { bio, cursos, destaques, experiencias, ferramentas, formacao } from '../data/sobre'

export default function Sobre() {
  return (
    <>
      <section className="container about-page">
        <div className="about-page__intro">
          <p className="eyebrow">sobre</p>
          <SplitTitle className="display-1 about-page__title" text="Oi, eu sou a Larissa" accent="." />
          <div className="about-page__bio">
            {bio.map((p, i) => (
              <Reveal as="p" key={i} delay={0.3 + i * 0.08}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="about-page__photo" delay={0.2}>
          <Polaroid tilt={3}>
            <img className="photo" src={foto} alt="Larissa, designer da Nunes Design" width="800" height="1000" />
          </Polaroid>
          <Tag color="garrafa" tilt={-5} className="about-page__tag">de Suzano para São Paulo</Tag>
          <Stamp className="about-page__stamp" size={120} />
        </Reveal>
      </section>

      <section className="container facts" aria-label="Em resumo">
        {destaques.map((d, i) => (
          <Reveal key={d.valor} className="fact" delay={i * 0.08}>
            <span className="fact__v">{d.valor}</span>
            <span className="fact__t">{d.texto}</span>
          </Reveal>
        ))}
      </section>

      <section className="resume" aria-labelledby="t-trajetoria">
        <div className="container">
          <Reveal as="h2" id="t-trajetoria" className="display-2 resume__title">
            Trajetória
          </Reveal>
          <ol className="jobs">
            {experiencias.map((e, i) => (
              <Reveal as="li" key={e.empresa} className="job" delay={i * 0.06}>
                <span className="job__period">{e.periodo}</span>
                <div className="job__head">
                  <h3 className="job__company">{e.empresa}</h3>
                  <p className="job__role">{e.cargo}</p>
                </div>
                <ul className="job__tasks">
                  {e.tarefas.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container study" aria-label="Formação e cursos">
        <div>
          <Reveal as="h2" className="study__h">Formação</Reveal>
          <ul className="study__list">
            {formacao.map((f) => (
              <Reveal as="li" key={f.titulo}>
                <strong>{f.titulo}</strong>
                <span>{f.instituicao}</span>
                <span className="study__status">{f.status}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <Reveal as="h2" className="study__h">Cursos</Reveal>
          <ul className="study__list">
            {cursos.map((c) => (
              <Reveal as="li" key={c.titulo}>
                <strong>{c.titulo}</strong>
                <span>{c.instituicao}</span>
                <span className="study__status">{c.status}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="study__tools">
          <Reveal as="h2" className="study__h">Ferramentas</Reveal>
          <Reveal as="ul" className="tools" delay={0.1}>
            {ferramentas.map((f, i) => (
              <li key={f} className={`tool tool--${['garrafa', 'creme', 'faisca', 'cacau'][i % 4]}`} style={{ '--tilt': `${[-3, 2, -1.5, 3, -2, 1.5, -3.5, 2.5][i % 8]}deg` }}>
                {f}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CTA titulo="Bora criar algo junto" />
    </>
  )
}
