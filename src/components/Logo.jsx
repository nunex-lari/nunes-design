import logo from '../assets/logo.svg?raw'
import mark from '../assets/mark.svg?raw'

// Logo vetorial extraído do manual de marca. A cor segue `color` do elemento pai;
// o ponto usa a variável --dot (faísca por padrão).
export function Logo({ className = '', dot, label = 'Nunes Design' }) {
  return (
    <span
      className={`logo ${className}`}
      role="img"
      aria-label={label}
      style={dot ? { '--dot': dot } : undefined}
      dangerouslySetInnerHTML={{ __html: logo }}
    />
  )
}

export function Mark({ className = '', dot, label = 'Nunes Design' }) {
  return (
    <span
      className={`mark ${className}`}
      role="img"
      aria-label={label}
      style={dot ? { '--dot': dot } : undefined}
      dangerouslySetInnerHTML={{ __html: mark }}
    />
  )
}
