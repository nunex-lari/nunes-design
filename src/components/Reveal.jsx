import { motion } from 'framer-motion'

// Faz o conteúdo surgir ao entrar na tela durante a rolagem.
export default function Reveal({ children, delay = 0, y = 40, as = 'div', className = '', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Título com as palavras subindo uma a uma, de dentro de uma máscara.
// Com `inView`, a animação começa quando o título entra na tela.
export function SplitTitle({ text, as = 'h1', className = '', delay = 0, accent, inView = false }) {
  const M = motion[as]
  const words = text.split(' ')
  const trigger = inView
    ? { initial: 'hide', whileInView: 'show', viewport: { once: true, amount: 0.3 } }
    : { initial: 'hide', animate: 'show' }
  return (
    <M className={className} aria-label={text + (accent || '')} {...trigger}>
      {words.map((w, i) => (
        <span className="split__mask" key={i} aria-hidden="true">
          <motion.span
            className="split__word"
            variants={{ hide: { y: '110%' }, show: { y: 0 } }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i === words.length - 1 && accent ? <span className="accent-dot">{accent}</span> : null}
          </motion.span>
        </span>
      ))}
    </M>
  )
}
