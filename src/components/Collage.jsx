// Elementos de apoio do manual: fita adesiva, etiqueta, moldura polaroide e onda.

export function Tape({ className = '', style }) {
  return <span className={`tape ${className}`} style={style} aria-hidden="true" />
}

export function Tag({ children, color = 'faisca', tilt = -3, className = '' }) {
  return (
    <span className={`tag tag--${color} ${className}`} style={{ '--tilt': `${tilt}deg` }}>
      {children}
    </span>
  )
}

// Imagem provisória do projeto: um bloco nas cores da marca até a foto real entrar.
export function ProjectArt({ projeto, variant = 0, ratio = '4 / 3', label = true }) {
  return (
    <div className={`art art--${projeto.cor} art--v${variant % 3}`} style={{ aspectRatio: ratio }}>
      <span className="art__shape art__shape--1" aria-hidden="true" />
      <span className="art__shape art__shape--2" aria-hidden="true" />
      <span className="art__initial" aria-hidden="true">
        {projeto.titulo.charAt(0).toLowerCase()}
        <span className="accent-dot">.</span>
      </span>
      {label ? <span className="art__label">imagem do projeto</span> : null}
    </div>
  )
}

// Capa do projeto: a imagem real quando existe, ou o bloco provisório.
export function ProjectCover({ projeto, variant = 0, ratio = '4 / 3', fit = 'cover', eager = false }) {
  if (!projeto.capa) return <ProjectArt projeto={projeto} variant={variant} ratio={ratio} />
  return (
    <img
      className="cover-img"
      src={projeto.capa}
      alt={projeto.capaAlt || projeto.titulo}
      style={{ aspectRatio: ratio, objectFit: fit }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export function Polaroid({ children, tilt = -2, tape = true, className = '' }) {
  return (
    <figure className={`polaroid ${className}`} style={{ '--tilt': `${tilt}deg` }}>
      {tape ? <Tape /> : null}
      {children}
    </figure>
  )
}

// Divisor ondulado (como na página “Conceito” do manual).
export function Wave({ from = 'garrafa', to = 'creme', band = 'faisca', flip = false }) {
  return (
    <div className={`wave wave--${to}`} aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
        <rect width="1440" height="220" className={`fill-${to}`} />
        <path
          className={`fill-${band}`}
          d="M0,0 L1440,0 L1440,40 C1300,190 1080,230 860,150 C640,70 420,20 0,120 Z"
        />
        <path
          className={`fill-${from}`}
          d="M0,0 L1440,0 L1440,10 C1290,140 1080,170 860,100 C640,30 420,-10 0,80 Z"
        />
      </svg>
    </div>
  )
}
