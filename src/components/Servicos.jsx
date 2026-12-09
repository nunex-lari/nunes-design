import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { servicos } from '../data/servicos'

// Lista dos tipos de projeto. Cada linha abre para mostrar o que está incluso.
export default function Servicos() {
  const [aberto, setAberto] = useState(0)

  return (
    <section id="servicos" className="section container" aria-labelledby="t-servicos">
      <div className="section__head">
        <Reveal as="h2" id="t-servicos" className="display-2">
          O que eu <em>faço</em>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/contato" className="link-arrow">
            pedir orçamento <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>

      <ul className="services">
        {servicos.map((s, i) => {
          const on = aberto === i
          const id = `servico-${i}`
          return (
            <Reveal as="li" key={s.nome} className={`service ${on ? 'service--on' : ''}`} delay={i * 0.05}>
              <h3 className="service__h">
                <button
                  className="service__btn"
                  aria-expanded={on}
                  aria-controls={id}
                  onClick={() => setAberto(on ? -1 : i)}
                >
                  <span className="service__name">{s.nome}</span>
                  <span className="service__icon" aria-hidden="true" />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={id}
                    className="service__body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="service__inner">
                      <p className="service__desc">{s.descricao}</p>
                      <div>
                        <p className="eyebrow">incluso</p>
                        <ul className="service__list">
                          {s.inclui.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        {s.combo ? <p className="service__combo">Dá para montar combos com várias peças.</p> : null}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
