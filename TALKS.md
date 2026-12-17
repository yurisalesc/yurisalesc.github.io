# Talks — atualização do portfólio

Este pacote adiciona `/talks/` ao projeto existente `yurisalesc/yurisalesc.github.io`. Não substitui o restante do site nem modifica a configuração do GitHub Actions.

## Instalação

1. Abra o terminal na raiz de seu clone do repositório, na branch `main`, com as alterações anteriores commitadas.
2. Execute `git pull --ff-only origin main`.
3. Descompacte `portfolio-talks-update.zip` diretamente na raiz do repositório, aceitando substituir os arquivos `app/main.tsx`, `app/ui.tsx` e `scripts/routes.mjs`. Os demais arquivos do pacote são novos.
4. Se quiser testar localmente, use Node.js 24 e execute `npm ci`, `npm run typecheck`, `npm run build` e `npm run preview`. Acesse `/talks/?lang=pt` e `/talks/?lang=en`.
5. Envie as alterações:

```bash
git add app/main.tsx app/ui.tsx app/Talks.tsx app/talks.css lib/talks.ts scripts/routes.mjs scripts/render-talks.py public/talks TALKS.md
git commit -m "Add bilingual talks and slide viewer"
git push origin main
```

O workflow existente gera e publica a página automaticamente. Verifique o build e o deploy na aba Actions.

## Como funciona

- `lib/talks.ts`: catálogo bilíngue, com títulos, descrições, eventos, datas, idioma original, número de slides e links para materiais.
- `app/Talks.tsx`: filtro por ano, visualizador com anterior/próximo, teclado, tela cheia (quando suportada), acesso e download do PDF original.
- `app/talks.css`: estilos que utilizam as variáveis já existentes de tema claro/escuro.
- `public/talks`: PDFs originais e imagens WebP das páginas, numeradas de 01 em diante. Os slides não são traduzidos.
- `scripts/render-talks.py`: utilitário local opcional para gerar as imagens de novos PDFs. O deploy não exige Python, pois as imagens já estão incluídas.

## Adicionar uma apresentação futuramente

1. Copie o PDF para `public/talks/<id>.pdf`, usando um identificador em minúsculas e hífens.
2. Instale as dependências opcionais do utilitário: `python -m pip install pymupdf pillow`.
3. Execute `python scripts/render-talks.py` para gerar as imagens. O programa imprime a quantidade de páginas de cada apresentação.
4. Acrescente a entrada correspondente em `lib/talks.ts`, com o número correto de páginas, informações em português e inglês, ano e o link opcional de GitHub ou Colab.
5. Faça commit das alterações, incluindo o PDF e suas imagens.

A ordenação é decrescente por ano. Para apresentações do mesmo ano, mantenha no catálogo as mais recentes primeiro; as datas exatas não foram fornecidas, então a ordem inicial inverte a sequência original enviada pelo autor.
