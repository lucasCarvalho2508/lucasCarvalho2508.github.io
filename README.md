# Vitrine — Portfólio do Lucas

Página vitrine do Lucas Carvalho: formação, projetos em destaque com
botões para repositório / ver rodando / Swagger. Angular 21 + SCSS puro,
responsivo para celular, tema azul elegante.

## Rodar no notebook

```bash
npm install
npm start        # abre em http://localhost:4200
npm test         # testes
npm run build    # build de produção em dist/vitrine-portfolio/browser
```

## Editar links e textos (só 1 arquivo)

Tudo fica em `src/app/vitrine/perfil.ts`:

- **LinkedIn**: cole a URL em `linkedin: ''`.
- **Currículo PDF**: coloque o arquivo em `public/curriculo.pdf` e troque
  `curriculoPdf: ''` por `curriculoPdf: 'curriculo.pdf'`.
- **Swagger da Fisio**: quando a API estiver num provedor gratuito, cole a
  URL do Swagger no botão "Swagger — testar a API".
- Link vazio = botão "em breve", sem clicar. Nada quebra.

> O Gerenciador Financeiro é app pessoal (Lucas e mãe): de propósito ele
> aparece **sem link público** na vitrine, como "Demo sob pedido".

## Publicar no GitHub Pages (arquitetura escolhida)

A vitrine mora no GitHub Pages; os fronts ficam na Vercel, os backs no
Railway e os dashboards pelo link do Power BI Service — tudo com dados
fictícios, só para mostrar.

1. Crie um repositório **público** no GitHub. Nome recomendado:
   `lucasCarvalho2508.github.io` (site na raiz, URL mais limpa:
   `https://lucascarvalho2508.github.io/`). Outro nome também funciona
   (ex.: `vitrine-portfolio` → `...github.io/vitrine-portfolio/`).
2. Suba esta pasta para esse repositório, na branch `main`
   (sem `node_modules` e sem `dist` — o `.gitignore` já cuida disso).
3. No repositório: **Settings → Pages → Build and deployment →
   Source: GitHub Actions**.
4. Pronto: o workflow `.github/workflows/deploy-pages.yml` builda e
   publica sozinho a cada `git push` na `main`. Ele já acerta o
   `base-href` conforme o nome do repo — sem isso a página abriria
   em branco no Pages.
5. O endereço final aparece em **Settings → Pages** e na aba
   **Actions**, no job de deploy.

## Publicar na Vercel (alternativa)

1. Suba esta pasta para um repositório no GitHub (ex.: `vitrine-portfolio`).
2. Em vercel.com → **Add New → Project** → importe o repositório.
3. A Vercel lê o `vercel.json` daqui (build `npm run build`, saída
   `dist/vitrine-portfolio/browser`) — é só clicar em **Deploy**.
4. Pronto: cada `git push` republica sozinho. Depois, se quiser, ligue um
   domínio próprio em **Settings → Domains**.

## Conectar o GitHub depois (já preparado)

`src/app/vitrine/github.service.ts` já busca os repositórios públicos pela
API do GitHub e converte em cards, com fallback para os projetos estáticos
de `perfil.ts` se der qualquer erro. Hoje a tela mostra só a curadoria
manual; ligar a seção "Do GitHub" é chamar `buscarProjetosDoGitHub()` no
componente. Sem token no front, nunca.
