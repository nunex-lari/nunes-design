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
export function SplitTitle({ text, as = 'h1', className = '', delay = 0, accent }) {
  const Tag = as
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text + (accent || '')}>
      {words.map((w, i) => (
        <span className="split__mask" key={i} aria-hidden="true">
          <motion.span
            className="split__word"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i === words.length - 1 && accent ? <span className="accent-dot">{accent}</span> : null}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
