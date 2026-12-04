# Majestic Docs

Código-fonte de [docs.mjsv.io](https://docs.mjsv.io), a documentação pública da Majestic Servers,
feita com [Docusaurus](https://docusaurus.io/).

## Rodando localmente

Precisa de Node.js 20 ou mais novo (o CI usa o 22).

```bash
npm ci          # instala as dependências exatas do package-lock.json
npm start       # servidor de desenvolvimento em http://localhost:3000, com recarga automática
npm run build   # gera o site estático em build/
npm run serve   # serve o build/ localmente para conferir o resultado
```

O build falha se houver link interno quebrado (`onBrokenLinks: "throw"`), então rode `npm run build`
antes de abrir o PR.

## Onde fica cada coisa

- `docs/` — as páginas, em Markdown. A barra lateral é gerada a partir das pastas; a ordem e o nome
  de cada categoria ficam no `_category_.json` dela.
- `docs/_rascunhos/` — notas que ainda não viraram página. Pastas que começam com `_` não são
  publicadas.
- `docusaurus.config.ts` — navbar, rodapé, redirecionamentos (das URLs antigas em `/docs/...`) e metadados.
- `src/css/custom.css` — cores e fontes da marca.
- `static/` — arquivos servidos como estão (logo, favicon, fontes, `CNAME`).

## Deploy

Todo push na `master` publica o site no GitHub Pages (`.github/workflows/deploy.yml`). Pull requests
para a `master` só rodam o build (`.github/workflows/test-deploy.yml`). Trabalhe em branch e abra PR.

## Pendências

- [ ] Separar os sistemas operacionais nas conexões SSH.
- [ ] Indexar as opções de clientes no início do guia.
