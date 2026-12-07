# Nunes Design: portfólio

Site de portfólio da Nunes Design (designernunes.com.br), feito em React + Vite.

## Rodar no computador

```bash
npm install
npm run dev
```

## Onde fica cada conteúdo

| O quê | Arquivo |
|---|---|
| Contatos (WhatsApp, e-mail, Instagram) | `src/data/site.js` |
| Projetos e categorias | `src/data/projects.js` |
| Serviços (o que está incluso) | `src/data/servicos.js` |
| Texto, experiências, cursos e ferramentas | `src/data/sobre.js` |
| Dúvidas frequentes | `src/data/faq.js` |
| Cores, fontes e estilos | `src/styles.css` |

## Próximas etapas

- Firebase: painel `/admin` para projetos e mensagens do formulário
- Publicação no Firebase Hosting com o domínio designernunes.com.br

## Publicação (Firebase Hosting)

- `firebase.json`: configuração do Hosting (pasta `dist`, todas as rotas caem no `index.html`).
- `.firebaserc`: ID do projeto Firebase.
- `.github/workflows/deploy.yml`: toda mudança no ramo `main` é publicada automaticamente.
  Precisa do segredo `FIREBASE_SERVICE_ACCOUNT` no GitHub.
- `public/sitemap.xml`: atualizar quando entrar um projeto novo.
