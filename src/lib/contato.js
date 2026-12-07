// Envio do formulário de contato.
// Na etapa do Firebase, esta função passa a salvar a mensagem no banco de dados,
// e ela aparece no painel /admin. Até lá, ela avisa que o envio ainda não está ligado
// e a página oferece mandar a mesma mensagem pelo WhatsApp.

export const formularioConectado = false

export async function enviarContato(dados) {
  if (!formularioConectado) {
    return { ok: false, motivo: 'nao-conectado' }
  }
  // TODO (etapa 3): salvar `dados` no Firestore.
  return { ok: false, motivo: 'nao-conectado' }
}

export function mensagemWhatsApp(d) {
  const linhas = [
    `Olá! Meu nome é ${d.nome}.`,
    d.tipo ? `Tipo de projeto: ${d.tipo}` : null,
    d.investimento ? `Investimento: ${d.investimento}` : null,
    d.prazo ? `Prazo: ${d.prazo}` : null,
    '',
    d.mensagem,
    '',
    `E-mail: ${d.email}`,
  ]
  return linhas.filter((l) => l !== null).join('\n')
}
