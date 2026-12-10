// Projetos do portfólio. Na etapa do Firebase, estes dados passam a vir do painel /admin.
// Galeria: grupo 1 aparece depois do desafio, 2 depois do processo e 3 depois do resultado.
// Padrão para projetos novos: mockups no grupo 3, como resultado (o Trick Crochê é exceção).

import trickCapa from '../assets/projetos/trick-croche/capa.webp'
import trickConceito from '../assets/projetos/trick-croche/conceito.webp'
import trickEtiqueta from '../assets/projetos/trick-croche/etiqueta.webp'
import trickAplicacoes from '../assets/projetos/trick-croche/aplicacoes.webp'
import trickSacola from '../assets/projetos/trick-croche/sacola.webp'
import macloCapa from '../assets/projetos/maclo-brecho/capa.webp'
import macloLogoVerde from '../assets/projetos/maclo-brecho/logo-verde.webp'
import macloPaleta from '../assets/projetos/maclo-brecho/paleta.webp'
import macloSacola from '../assets/projetos/maclo-brecho/sacola.webp'
import macloCartoes from '../assets/projetos/maclo-brecho/cartoes.webp'
import macloPlaca from '../assets/projetos/maclo-brecho/placa.webp'
import macloConceito from '../assets/projetos/maclo-brecho/conceito.webp'
import feitosaCapa from '../assets/projetos/feitosa-tapecaria/capa.webp'
import feitosaPaleta from '../assets/projetos/feitosa-tapecaria/paleta.webp'
import feitosaElementos from '../assets/projetos/feitosa-tapecaria/elementos.webp'
import feitosaBeleza from '../assets/projetos/feitosa-tapecaria/beleza-conforto.webp'
import feitosaCaminhao from '../assets/projetos/feitosa-tapecaria/caminhao.webp'
import feitosaEtiqueta from '../assets/projetos/feitosa-tapecaria/etiqueta.webp'

export const categorias = ['Identidade Visual', 'Social Media', 'Impressos', 'Vetorização', 'Editorial']

export const projetos = [
  {
    slug: 'trick-croche',
    titulo: 'Trick Crochê',
    cliente: 'Patrick Feitosa',
    categoria: 'Identidade Visual',
    ano: '2026',
    cor: 'garrafa',
    capa: trickCapa,
    capaAlt: 'Logo da Trick Crochê em forma de adesivo sobre um tricô creme',
    resumo:
      'Identidade visual para uma marca de crochê que queria fugir do óbvio: jovem, divertida e com o próprio crochê dentro do logo.',
    entregas: ['Logo', 'Conceito', 'Paleta de cores', 'Personagens', 'Aplicações'],
    desafio:
      'O Patrick faz peças de crochê e queria uma marca com a cara dele. Nada do visual delicado que costuma aparecer nesse ramo: a ideia era passar jovialidade e a personalidade dele em cada aplicação.',
    processo:
      'O nome veio do próprio apelido dele, Trick. Na construção do logo, a agulha e o novelo de linha entram no desenho das letras, então o crochê está dentro da marca, e não só ao lado dela. Para deixar tudo mais leve, criei personagens que acompanham a identidade e dão humor à comunicação.',
    resultado:
      'Uma identidade completa, pensada a partir do que o Patrick gosta e do que ele queria transmitir, que funciona do adesivo à sacola e à etiqueta das peças.',
    galeria: [
      { src: trickAplicacoes, alt: 'Logo aplicado sobre texturas de linha e em uma pessoa usando balaclava de crochê', largura: 'inteira', grupo: 1 },
      { src: trickConceito, alt: 'Construção do logo: agulha de crochê, linhas de crochê e o apelido Trick, com personagens e paleta de cores', largura: 'metade', grupo: 2 },
      { src: trickSacola, alt: 'Sacola de papel kraft com o logo da Trick Crochê e o personagem novelo', largura: 'metade', grupo: 3 },
      { src: trickEtiqueta, alt: 'Etiqueta verde da Trick Crochê com a frase “feito especialmente pra você”', largura: 'metade', grupo: 3 },
    ],
  },
  {
    slug: 'maclo-brecho',
    titulo: 'Macló Brechó',
    cliente: 'Maclóvia',
    categoria: 'Identidade Visual',
    ano: '2026',
    cor: 'faisca',
    capa: macloCapa,
    capaAlt: 'Logo do Macló Brechó em rosa, com o ícone de crisântemo sobre fundo creme',
    resumo:
      'Identidade visual para um brechó acolhedor e delicado, construída a partir do significado do nome da dona.',
    entregas: ['Logo', 'Conceito', 'Paleta de cores', 'Elementos de apoio', 'Aplicações'],
    desafio:
      'A Maclóvia estava montando o seu brechó e queria uma marca acolhedora e delicada, diferente das que ela já conhecia.',
    processo:
      'O ponto de partida foi o próprio nome dela. Maclóvia, por extensão simbólica, representa quem abre portas, desbloqueia caminhos e tem a percepção para revelar verdades ocultas. Como ela gosta de flores, busquei uma que conversasse com esse significado e cheguei ao crisântemo branco, conhecido como a flor da verdade, que virou o ícone da marca. No logotipo, as letras ficam unidas, mas com um caminho entre elas que revela as suas formas.',
    resultado:
      'Uma marca delicada e cheia de significado, com uma paleta suave e um ícone que se desdobra em padrões na sacola, nos cartões e na placa da loja.',
    galeria: [
      { src: macloLogoVerde, alt: 'Versão horizontal do logo em creme sobre fundo verde, com pétalas do crisântemo', largura: 'metade', grupo: 1 },
      { src: macloPaleta, alt: 'Paleta de cores do Macló Brechó: rosa, azul, creme, lilás, verde, verde-claro, pêssego e azul-claro', largura: 'metade', grupo: 1 },
      { src: macloConceito, alt: 'Conceito da marca: crisântemo branco, a flor da verdade, e o significado do nome Maclóvia', largura: 'metade', grupo: 2 },
      { src: macloSacola, alt: 'Sacola de papel com o logo do Macló Brechó em rosa', largura: 'metade', grupo: 3 },
      { src: macloPlaca, alt: 'Placa redonda de madeira com o logo do Macló Brechó na fachada', largura: 'metade', grupo: 3 },
      { src: macloCartoes, alt: 'Cartões de visita verde e rosa com o padrão de pétalas do crisântemo', largura: 'metade', grupo: 3 },
    ],
  },
  {
    slug: 'feitosa-tapecaria',
    titulo: 'Feitosa Tapeçaria',
    cliente: 'Edmar Feitosa',
    categoria: 'Identidade Visual',
    ano: '2026',
    cor: 'cacau',
    capa: feitosaCapa,
    capaAlt: 'Logo da Feitosa Tapeçaria em creme, com letras de assinatura, sobre fundo azul com padrão de poltronas',
    resumo:
      'Nova identidade para uma tapeçaria que queria deixar o visual antigo para trás e ganhar presença, com uma marca que parece uma assinatura.',
    entregas: ['Logo', 'Conceito', 'Paleta de cores', 'Elementos de apoio', 'Aplicações'],
    desafio:
      'O Edmar já tinha uma logo, mas ela não acompanhava mais o momento da tapeçaria. Ele queria uma identidade moderna, que aparecesse de verdade nas redes sociais e mostrasse a personalidade do negócio.',
    processo:
      'Comecei pela cor preferida dele, o vermelho, e construí a paleta a partir dela: laranja, amarelo e creme trazem calor e energia, e um azul profundo equilibra o conjunto. O logotipo foi desenhado como uma assinatura, como se o Edmar assinasse cada peça que sai da oficina. Para acompanhar a marca, criei ícones de poltronas, cadeiras e sofás que viram padrões e aparecem em todas as aplicações.',
    resultado:
      'Uma marca com personalidade e presença, que se reconhece de longe: do caminhão que roda pela cidade à etiqueta costurada no estofado, passando pelos posts nas redes.',
    galeria: [
      { src: feitosaPaleta, alt: 'Paleta de cores da Feitosa Tapeçaria: creme, amarelo, laranja, vermelho e azul-marinho', largura: 'metade', grupo: 1 },
      { src: feitosaBeleza, alt: 'Peça vertical vermelha com padrão de poltronas, a frase “beleza e conforto” e o logo', largura: 'metade', grupo: 1 },
      { src: feitosaElementos, alt: 'Elementos da marca: ícones de poltrona, cadeira e sofá em creme sobre fundo laranja', largura: 'inteira', grupo: 2 },
      { src: feitosaCaminhao, alt: 'Caminhão da tapeçaria adesivado com o logo, a faixa vermelha com ícones e os serviços: sofás, cadeiras, colchões e reformas', largura: 'metade', grupo: 3 },
      { src: feitosaEtiqueta, alt: 'Etiqueta de tecido azul-marinho costurada com o logo da Feitosa Tapeçaria em creme', largura: 'metade', grupo: 3 },
    ],
  },
]

export const getProjeto = (slug) => projetos.find((p) => p.slug === slug)
