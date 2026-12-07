// Conteúdo PROVISÓRIO. Na etapa 3 estes dados passam a vir do Firebase,
// cadastrados pelo painel /admin.

export const categorias = ['Identidade Visual', 'Social Media', 'Impressos', 'Vetorização', 'Editorial']

export const projetos = [
  {
    slug: 'cafe-raiz',
    titulo: 'Café Raiz',
    cliente: 'Café Raiz Torrefação',
    categoria: 'Identidade Visual',
    ano: '2026',
    cor: 'garrafa',
    resumo:
      'Identidade visual para uma torrefação artesanal que queria sair do lugar-comum do café “rústico” sem perder o calor do produto.',
    entregas: ['Logotipo', 'Paleta e tipografia', 'Embalagens', 'Manual de marca'],
    desafio:
      'A marca nasceu de uma família de produtores e precisava conversar com um público mais jovem, que compra café especial pela internet, sem parecer distante de quem acompanha a torrefação desde o começo.',
    processo:
      'Comecei com uma conversa longa sobre a história da família e visitei a torrefação. Daí saíram as palavras-chave do projeto: origem, cuidado e conversa. Testei três caminhos visuais, e o escolhido parte do desenho das curvas de nível da fazenda.',
    resultado:
      'Uma identidade flexível, que funciona do selo da embalagem ao perfil no Instagram, e um manual simples para a equipe aplicar sozinha.',
  },
  {
    slug: 'studio-mova',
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
