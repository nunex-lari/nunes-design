import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { site, whatsappLink } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo className="footer__logo" />
        <div className="footer__cols">
          <div>
            <p className="eyebrow">navegue</p>
            <ul>
              <li><Link to="/projetos">Projetos</Link></li>
              <li><Link to="/sobre">Sobre</Link></li>
              <li><Link to="/#servicos">Serviços</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">redes</p>
            <ul>
              <li><a href={site.instagramUrl} target="_blank" rel="noreferrer">{site.instagram}</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">fale comigo</p>
            <ul>
              <li><a href={whatsappLink()} target="_blank" rel="noreferrer">{site.telefone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} Nunes Design</span>
        <span>feito sob medida, com ponto final.</span>
      </div>
    </footer>
  )
}
