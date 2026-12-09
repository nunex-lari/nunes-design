import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo, Mark } from './Logo'
import { whatsappLink } from '../data/site'

const links = [
  { to: '/projetos', label: 'projetos' },
  { to: '/sobre', label: 'sobre' },
  { to: '/#servicos', label: 'serviços', ancora: true },
  { to: '/contato', label: 'contato' },
]

export default function Header() {
  const { pathname, key } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [pastIntro, setPastIntro] = useState(false)
  const [open, setOpen] = useState(false)
  const darkHero = pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setPastIntro(window.scrollY > window.innerHeight * 0.6)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [key])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  // Na página inicial o topo mostra só o logo: o menu aparece ao rolar para baixo.
  const hidden = darkHero && !pastIntro && !open
  const onDark = (darkHero && !scrolled) || open

  return (
    <header className={`header ${scrolled && !open && !hidden ? 'header--solid' : ''} ${onDark ? 'header--on-dark' : ''} ${hidden ? 'header--hidden' : ''}`}>
      <div className="header__inner container">
        <Link to="/" className="header__brand" aria-label="Nunes Design, página inicial">
          <Mark />
        </Link>

        <nav className="header__nav" aria-label="Principal">
          {links.map((l) => (
            l.ancora ? (
              <Link key={l.to} to={l.to} className="header__link">
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} className="header__link">
                {l.label}
              </NavLink>
            )
          ))}
          <a className="btn btn--small btn--faisca" href={whatsappLink()} target="_blank" rel="noreferrer">
            pedir orçamento
          </a>
        </nav>

        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'fechar' : 'menu'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container mobile-menu__nav" aria-label="Menu">
              {[{ to: '/', label: 'início' }, ...links].map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  {(() => {
                    const L = l.ancora ? Link : NavLink
                    return (
                      <L to={l.to} className="mobile-menu__link">
                        {l.label}
                        <span className="accent-dot">.</span>
                      </L>
                    )
                  })()}
                </motion.div>
              ))}
            </nav>
            <div className="container mobile-menu__foot">
              <Logo className="mobile-menu__logo" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
