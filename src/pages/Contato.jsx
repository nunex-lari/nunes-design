import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal, { SplitTitle } from '../components/Reveal'
import { categorias } from '../data/projects'
import { faq } from '../data/faq'
import { site, whatsappLink } from '../data/site'
import { enviarContato, mensagemWhatsApp } from '../lib/contato'

const vazio = { nome: '', email: '', whatsapp: '', tipo: '', investimento: '', prazo: '', mensagem: '', site: '' }

function validar(d) {
  const e = {}
  if (!d.nome.trim()) e.nome = 'Conta pra mim o seu nome.'
  if (!d.email.trim()) e.email = 'Preciso de um e-mail para responder.'
  else if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = 'Esse e-mail parece incompleto.'
  if (!d.mensagem.trim()) e.mensagem = 'Escreva um pouco sobre o projeto.'
  return e
}

function Campo({ id, label, erro, opcional, children }) {
  return (
    <div className={`field ${erro ? 'field--erro' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label} {opcional ? <span className="field__opt">(opcional)</span> : null}
      </label>
      {children}
      {erro ? (
        <p className="field__erro" id={`${id}-erro`}>
          {erro}
        </p>
      ) : null}
    </div>
  )
}

function Faq() {
  const [aberto, setAberto] = useState(-1)
  return (
    <section className="container faq" aria-labelledby="t-faq">
      <Reveal as="h2" id="t-faq" className="display-2">
        Dúvidas <em>frequentes</em>
      </Reveal>
      <ul className="faq__list">
        {faq.map((f, i) => {
          const on = aberto === i
          return (
            <li key={f.p} className={`faq__item ${on ? 'faq__item--on' : ''}`}>
              <h3>
                <button className="faq__q" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setAberto(on ? -1 : i)}>
                  {f.p}
                  <span className="service__icon" aria-hidden="true" />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`faq-${i}`}
                    className="faq__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{f.r}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default function Contato() {
  const [d, setD] = useState(vazio)
  const [erros, setErros] = useState({})
  const [estado, setEstado] = useState('editando') // editando | enviando | enviado | nao-conectado | falhou

  const set = (k) => (ev) => {
    setD((x) => ({ ...x, [k]: ev.target.value }))
    if (erros[k]) setErros((x) => ({ ...x, [k]: undefined }))
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (d.site) return // campo invisível: só robôs preenchem
    const e = validar(d)
    setErros(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus()
      return
    }
    setEstado('enviando')
    try {
      const r = await enviarContato(d)
      setEstado(r.ok ? 'enviado' : r.motivo === 'nao-conectado' ? 'nao-conectado' : 'falhou')
    } catch {
      setEstado('falhou')
    }
  }

  const aria = (k) => (erros[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-erro` } : {})

  return (
    <>
      <section className="container contact">
        <div className="contact__intro">
          <p className="eyebrow">contato</p>
          <SplitTitle className="display-1" text="Vamos conversar" accent="." />
          <Reveal as="p" className="lead" delay={0.35}>
            Conta um pouco sobre o seu projeto. Respondo em até <strong>1 dia útil</strong>.
          </Reveal>

          <Reveal as="ul" className="channels" delay={0.45}>
            <li>
              <span className="eyebrow">whatsapp</span>
              <a href={whatsappLink()} target="_blank" rel="noreferrer">{site.telefone}</a>
            </li>
            <li>
              <span className="eyebrow">e-mail</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <span className="eyebrow">instagram</span>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">{site.instagram}</a>
            </li>
          </Reveal>
        </div>

        <Reveal className="contact__card" delay={0.2}>
          <AnimatePresence mode="wait">
            {estado === 'enviado' ? (
              <motion.div key="ok" className="form-done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <p className="form-done__t">Mensagem enviada<span className="accent-dot">.</span></p>
                <p>Obrigada, {d.nome.split(' ')[0]}! Respondo em até 1 dia útil.</p>
              </motion.div>
            ) : estado === 'nao-conectado' ? (
              <motion.div key="nc" className="form-done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <p className="form-done__t">Quase lá<span className="accent-dot">.</span></p>
                <p>
                  O formulário ainda está sendo conectado, então a sua mensagem <strong>não foi enviada</strong>. Ela já está
                  pronta: é só mandar pelo WhatsApp.
                </p>
                <div className="form-done__actions">
                  <a className="btn btn--garrafa" href={whatsappLink(mensagemWhatsApp(d))} target="_blank" rel="noreferrer">
                    enviar pelo WhatsApp
                  </a>
                  <button className="btn btn--outline" onClick={() => setEstado('editando')}>voltar e editar</button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" className="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="form__row">
                  <Campo id="nome" label="Nome" erro={erros.nome}>
                    <input id="nome" name="nome" autoComplete="name" value={d.nome} onChange={set('nome')} {...aria('nome')} />
                  </Campo>
                  <Campo id="email" label="E-mail" erro={erros.email}>
                    <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={d.email} onChange={set('email')} {...aria('email')} />
                  </Campo>
                </div>
                <Campo id="whatsapp" label="WhatsApp" opcional>
                  <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="(11) 90000-0000" value={d.whatsapp} onChange={set('whatsapp')} />
                </Campo>

                <fieldset className="field">
                  <legend className="field__label">Tipo de projeto <span className="field__opt">(opcional)</span></legend>
                  <div className="choices">
                    {categorias.map((c) => (
                      <label key={c} className={`choice ${d.tipo === c ? 'choice--on' : ''}`}>
                        <input type="radio" name="tipo" value={c} checked={d.tipo === c} onChange={set('tipo')} />
                        {c}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="form__row">
                  <Campo id="investimento" label="Investimento" opcional>
                    <input id="investimento" name="investimento" placeholder="ex: R$ 500, ou ainda não sei" value={d.investimento} onChange={set('investimento')} />
                  </Campo>
                  <Campo id="prazo" label="Prazo" opcional>
                    <input id="prazo" name="prazo" placeholder="ex: até o fim do mês" value={d.prazo} onChange={set('prazo')} />
                  </Campo>
                </div>

                <Campo id="mensagem" label="Mensagem" erro={erros.mensagem}>
                  <textarea id="mensagem" name="mensagem" rows={5} placeholder="Conta sobre a sua marca e o que você precisa." value={d.mensagem} onChange={set('mensagem')} {...aria('mensagem')} />
                </Campo>

                <div className="form__hp" aria-hidden="true">
                  <label htmlFor="site">Não preencha</label>
                  <input id="site" name="site" tabIndex={-1} autoComplete="off" value={d.site} onChange={set('site')} />
                </div>

                {estado === 'falhou' ? (
                  <p className="form__falha" role="alert">
                    Não consegui enviar agora. Tente de novo, ou fale comigo pelo <a href={whatsappLink(mensagemWhatsApp(d))} target="_blank" rel="noreferrer">WhatsApp</a>.
                  </p>
                ) : null}

                <button className="btn btn--faisca form__submit" type="submit" disabled={estado === 'enviando'}>
                  {estado === 'enviando' ? 'enviando…' : 'enviar mensagem'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </section>

      <Faq />
    </>
  )
}
