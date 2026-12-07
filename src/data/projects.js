// Projetos do portfólio. Na etapa do Firebase, estes dados passam a vir do painel /admin.
// Projetos com `exemplo: true` são provisórios e saem antes da publicação.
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
    slug: 'studio-mova',
    exemplo: true,
    titulo: 'Studio Mova',
    cliente: 'Mova Pilates',
    categoria: 'Social Media',
    ano: '2026',
    cor: 'faisca',
    resumo:
      'Sistema de posts e templates para um estúdio de pilates que precisava de constância no Instagram sem depender de designer toda semana.',
    entregas: ['Grade de posts', 'Templates editáveis', 'Destaques', 'Guia de uso'],
    desafio:
      'O estúdio postava pouco porque cada peça levava horas para ficar pronta. O objetivo era criar um visual reconhecível que a própria equipe conseguisse alimentar.',
    processo:
      'Mapeei os tipos de conteúdo que mais se repetiam (aulas, dicas, depoimentos, avisos) e desenhei um módulo para cada um, com regras claras de cor, foto e texto.',
    resultado:
      'Vinte templates editáveis, uma grade organizada e uma frequência de postagens que dobrou nos primeiros dois meses.',
  },
  {
    slug: 'revista-quintal',
    exemplo: true,
    titulo: 'Revista Quintal',
    cliente: 'Coletivo Quintal',
    categoria: 'Editorial',
    ano: '2025',
    cor: 'cacau',
    resumo:
      'Projeto gráfico de uma revista independente sobre hortas urbanas, com colagens, fotografia e muito respiro.',
    entregas: ['Projeto gráfico', 'Capa', 'Diagramação', 'Ilustrações em colagem'],
    desafio:
      'Organizar textos longos, receitas e guias práticos numa publicação que fosse gostosa de folhear e barata de imprimir.',
    processo:
      'Defini um grid de doze colunas com duas famílias tipográficas e criei uma linguagem de colagem a partir de fotos dos próprios leitores e recortes de catálogos antigos de sementes.',
    resultado:
      'Uma revista de 64 páginas impressa em duas cores, com uma edição esgotada em três semanas.',
  },
]

export const getProjeto = (slug) => projetos.find((p) => p.slug === slug)
