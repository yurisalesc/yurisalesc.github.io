# Yuri Costa — Portfolio

Portfólio estático com tema vaporwave (escuro por padrão, claro opcional), interface em PT/EN, projetos open source e blog importado do DEV.to.

**Stack:** React 19, TypeScript, Vite, CSS, Lucide e GitHub Actions + GitHub Pages. Não há servidor próprio, banco de dados, login de administrador, editor de textos ou segredos. Para publicar artigos, escreva diretamente em https://dev.to/yurisales.

## Rodar localmente

Recomendado Node.js 24 LTS (mínimo 22.13).

```sh
npm ci
npm run dev
```

Para atualizar os dados públicos do GitHub e do DEV.to:

```sh
npm run sync
```

Para verificar e gerar o site:

```sh
npm run typecheck
npm run build
npm run preview
```

A compilação cria arquivos estáticos em `dist/`, incluindo as rotas `/`, `/about/`, `/projects/`, `/blog/` e `/blog/dev/<slug>/`. Não precisa de reescrita de URLs no servidor. O arquivo `404.html` trata páginas inexistentes. O seletor de idioma funciona com `?lang=pt` ou `?lang=en`; links internos propagam a seleção. Artigos permanecem no idioma de publicação. O tema e idioma também são lembrados no navegador quando possível.

## Publicar gratuitamente no GitHub Pages

1. Crie um **repositório público e vazio** em https://github.com/new chamado exatamente `yurisalesc.github.io` (sem README automático).
2. Abra o terminal na pasta extraída, que contém `package.json` e `.github/workflows/pages.yml`.
3. Execute:

```sh
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/yurisalesc/yurisalesc.github.io.git
git push -u origin main
```

4. No repositório, abra **Settings → Pages → Build and deployment → Source → GitHub Actions**.
5. Na aba **Actions**, selecione o workflow **Publish portfolio to GitHub Pages** e clique em **Run workflow** (branch `main`). Se a primeira execução de push tiver falhado porque Pages ainda não estava habilitado, essa execução manual repete o deploy.
6. Aguarde o workflow terminar com sucesso. O endereço será **https://yurisalesc.github.io/**.

Não precisa comprar domínio nem pagar hospedagem: o GitHub Pages está disponível para repositórios públicos no GitHub Free, dentro dos limites do serviço. É possível usar outro nome de repositório; neste caso, o endereço será `https://yurisalesc.github.io/NOME-DO-REPO/`. O workflow identifica o caminho-base automaticamente.

## Atualização do blog e projetos

O workflow já está incluído em `.github/workflows/pages.yml`. Ele:

- importa os artigos públicos de `yurisales` no DEV.to e tenta importar o Markdown de cada artigo;
- sincroniza os repositórios públicos de `yurisalesc` no GitHub;
- verifica os tipos, gera arquivos HTML para cada rota e publica o resultado;
- roda a cada push para `main`, manualmente ou duas vezes ao dia (03:17 e 15:17 UTC; 00:17 e 12:17 em Brasília, sujeito a atrasos de agenda).

Se o serviço de origem estiver indisponível, a compilação manual pode usar o snapshot verificado incluído. A atualização agendada falha de propósito quando uma das listas públicas não puder ser obtida, evitando substituir a versão já publicada por dados antigos. Quando só a leitura do corpo de um artigo falhar, o leitor exibe o link para a publicação original no DEV.to. Se o repositório público ficar sem atividade por período prolongado, o GitHub pode desativar workflows agendados; reative na aba Actions.

Não é necessário fornecer tokens ou credenciais. Apenas altere as configurações de Pages uma vez.

## Pastas

- `app/`: páginas, componentes e estilos
- `lib/`: traduções, tipos, Markdown e snapshot público
- `public/`: arte vaporwave e materiais dos projetos
- `scripts/`: importação de dados públicos e geração de rotas
- `.github/workflows/pages.yml`: publicação automatizada

Os dados originais do antigo editor privado não são publicados. As demonstrações de Missas Perto de Mim e Skill Aggregator permanecem identificadas como fluxos ilustrativos, e My Next Contrib mantém o GIF do README.

Referências: [GitHub Pages](https://docs.github.com/pt/pages/quickstart), [GitHub Actions para Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Forem API](https://developers.forem.com/api/v1), [Vite](https://vite.dev/guide/static-deploy.html).
