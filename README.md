# Yuri Costa — Portfólio

Código-fonte do meu site pessoal e portfólio, disponível em **[yurisalesc.github.io](https://yurisalesc.github.io/)**.

Reúne projetos open source, artigos técnicos, palestras com visualizador de slides e um resumo da minha trajetória em engenharia de software e inteligência artificial.

## Seções

- **Início (`/`)** — Apresentação, projetos em destaque e artigos mais recentes.
- **Sobre (`/about`)** — Trajetória, stack e áreas de interesse (Python, arquitetura de software, IA aplicada, LLMs e sistemas RAG).
- **Projetos (`/projects`)** — Projetos em destaque e catálogo de repositórios públicos sincronizados automaticamente do GitHub, com busca e filtro por linguagem.
- **Blog (`/blog`)** — Artigos técnicos importados do [DEV Community](https://dev.to/yurisales), com leitura integrada no site.
- **Talks (`/talks`)** — Palestras e minicursos sobre Python, engenharia de software e IA, com filtro por ano, visualizador de slides embutido, acesso/download dos PDFs originais e links para materiais.

A interface conta com suporte bilíngue (**PT / EN**) e alternância entre **tema escuro e claro**.

## Stack e publicação

- **Frontend:** React 19, TypeScript, Vite, CSS e Lucide Icons.
- **Hospedagem e CI/CD:** GitHub Pages via GitHub Actions (`.github/workflows/pages.yml`).
- **Conteúdo dinâmico sem backend:** durante o build, um script sincroniza os repositórios públicos do GitHub e os artigos publicados no DEV.to e gera páginas estáticas para todas as rotas. A publicação ocorre automaticamente a cada push na branch `main` e em atualizações agendadas diárias.

## Estrutura

- `app/` — Páginas, componentes de interface e estilos
- `lib/` — Catálogo de palestras, internacionalização (PT/EN), parser de Markdown e tipos
- `public/` — Assets estáticos, mídias dos projetos e slides/PDFs em `public/talks/`
- `scripts/` — Sincronização de dados públicos, geração de permalinks estáticos e renderização de slides
- `.github/workflows/pages.yml` — Workflow de build e deploy no GitHub Pages

## Links

- **Portfólio:** [yurisalesc.github.io](https://yurisalesc.github.io/)
- **GitHub:** [github.com/yurisalesc](https://github.com/yurisalesc)
- **DEV Community:** [dev.to/yurisales](https://dev.to/yurisales)
- **LinkedIn:** [linkedin.com/in/yuriscosta](https://linkedin.com/in/yuriscosta)
