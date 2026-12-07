import { useLayoutEffect, useRef } from 'react'
import svg from '../assets/logo-motion.svg?raw'

// Logo animado da abertura (aprovado na prévia):
// 1. as letras de "nunes" sobem uma a uma, de trás da linha de base;
// 2. o ponto sobe como as letras e logo dá um pulo alto, acima das letras;
// 3. "design" é digitado com um cursor laranja;
// 4. depois disso o ponto segue dando pulinhos sem parar.
// Com "reduzir movimento" ativo no sistema, o logo aparece pronto e parado.
const outBack = 'cubic-bezier(.34,1.56,.64,1)'
const outExpo = 'cubic-bezier(.16,1,.3,1)'
const hopLoop = [
  { transform: 'none', offset: 0 },
  { transform: 'translateY(0) scale(1.15,.85)', offset: 0.07 },
  { transform: 'translateY(-55%) scale(.95,1.06)', offset: 0.2 },
  { transform: 'translateY(0) scale(1.1,.9)', offset: 0.34 },
  { transform: 'none', offset: 0.45 },
  { transform: 'none', offset: 1 },
]
const bigHop = [
  { transform: 'none', offset: 0 },
  { transform: 'scale(1.25,.75)', offset: 0.12, easing: 'cubic-bezier(.2,.7,.3,1)' },
  { transform: 'translateY(-330%) scale(.9,1.12)', offset: 0.5, easing: 'cubic-bezier(.6,0,.9,.5)' },
  { transform: 'translateY(0) scale(1.3,.7)', offset: 0.8, easing: 'ease-out' },
  { transform: 'translateY(-25%) scale(.96,1.04)', offset: 0.9, easing: 'ease-in' },
  { transform: 'none', offset: 1 },
]

export default function LogoMotion({ className = '', delay = 0 }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !root.animate) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const letters = [...root.querySelectorAll('.lt')]
    const dot = root.querySelector('.dot')
    const glyphs = [...root.querySelectorAll('.gl')]
    const caret = root.querySelector('.caret')
    const glyphX = glyphs.map((g) => {
      const b = g.getBBox()
      return b.x + b.width + 2
    })
    const anims = []
    const A = (el, kf, opt) => anims.push(el.animate(kf, { fill: 'both', ...opt, delay: delay + (opt.delay || 0) }))

    letters.forEach((el, i) =>
      A(el, [{ transform: 'translateY(115%) rotate(6deg)' }, { transform: 'none' }], {
        duration: 900, delay: 120 + i * 110, easing: outBack,
      }),
    )
    const dotIn = 120 + letters.length * 110
    A(dot, [{ transform: 'translateY(115%) rotate(6deg)' }, { transform: 'none' }], {
      duration: 480, delay: dotIn, easing: outExpo,
    })
    A(dot, bigHop, { duration: 1100, delay: dotIn + 420, fill: 'none' })

    const t0 = 1350
    const step = 85
    glyphs.forEach((g, i) => A(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: t0 + i * step }))
    glyphs.forEach((g, i) => {
      const x = `translateX(${glyphX[i] - 851}px)`
      A(caret, [{ transform: x }, { transform: x }], { duration: 1, delay: t0 + i * step })
    })
    A(caret, [
      { opacity: 0 }, { opacity: 1, offset: 0.01 }, { opacity: 1, offset: 0.55 }, { opacity: 0, offset: 0.6 },
      { opacity: 1, offset: 0.7 }, { opacity: 0, offset: 0.75 }, { opacity: 1, offset: 0.85 }, { opacity: 0, offset: 1 },
    ], { duration: 1900, delay: t0 })
    A(dot, hopLoop, {
      duration: 1600, delay: t0 + glyphs.length * step + 1900, iterations: Infinity, easing: 'ease-in-out', fill: 'none',
    })

    return () => anims.forEach((a) => a.cancel())
  }, [delay])

  return <span ref={ref} className={`logo-motion ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
}
