// Projetos do portfólio. Na etapa do Firebase, estes dados passam a vir do painel /admin.
// Projetos com `exemplo: true` são provisórios e saem antes da publicação.

import trickCapa from '../assets/projetos/trick-croche/capa.webp'
import trickConceito from '../assets/projetos/trick-croche/conceito.webp'
import trickEtiqueta from '../assets/projetos/trick-croche/etiqueta.webp'
import trickAplicacoes from '../assets/projetos/trick-croche/aplicacoes.webp'
import trickSacola from '../assets/projetos/trick-croche/sacola.webp'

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
      { src: trickConceito, alt: 'Construção do logo: agulha de crochê, linhas de crochê e o apelido Trick, com personagens e paleta de cores', largura: 'metade', grupo: 1 },
      { src: trickEtiqueta, alt: 'Etiqueta verde da Trick Crochê com a frase “feito especialmente pra você”', largura: 'metade', grupo: 1 },
      { src: trickAplicacoes, alt: 'Logo aplicado sobre texturas de linha e em uma pessoa usando balaclava de crochê', largura: 'inteira', grupo: 2 },
      { src: trickSacola, alt: 'Sacola de papel kraft com o logo da Trick Crochê e o personagem novelo', largura: 'metade', grupo: 2 },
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
