import Reveal from './Reveal'
import { site, whatsappLink } from '../data/site'

export default function CTA({ titulo = 'Vamos tirar a sua marca do papel' }) {
  return (
    <section className="cta" aria-labelledby="t-cta">
      <div className="container cta__inner">
        <Reveal as="h2" id="t-cta" className="cta__title">
          {titulo}
          <span className="cta__dot">.</span>
        </Reveal>
        <Reveal delay={0.1} className="cta__actions">
          <a className="btn btn--cacau" href={whatsappLink()} target="_blank" rel="noreferrer">
            chamar no WhatsApp
          </a>
          <a className="btn btn--ghost-light" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
