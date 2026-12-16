# Lacrei Saúde – Desafio Técnico Front-end

Aplicação com duas páginas principais conectadas por roteamento — **acolhimento/missão** e **busca de atendimento** (com página de detalhes da pessoa profissional) — seguindo o **Marsha Design System** da Lacrei Saúde, com foco em acessibilidade, responsividade e performance.

- **Deploy:** https://desafio-tecnico-lacrei-saude-zeta.vercel.app
- **Repositório:** https://github.com/Iam-cesar/desafio-tecnico-lacrei-saude

## Stack

| Item | Escolha |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 |
| Linguagem | TypeScript (strict) |
| Estilo | styled-components 6 com `StyledComponentsRegistry` (SSR sem quebra de estilo) e `compiler.styledComponents` |
| Fonte | Nunito via `@fontsource` (auto-hospedada, sem requisição a terceiros) |
| Testes | Jest 30 + React Testing Library + user-event |
| Mock de API | Route Handler `GET /api/profissionais` lendo `src/data/professionals.json` |
| CI | GitHub Actions: typecheck → testes → build |

## Rodando localmente

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Sobe o build de produção |
| `npm run typecheck` | Checagem de tipos |
| `npm test` | Testes unitários |
| `npm run test:coverage` | Testes com cobertura |

## Rotas

| Rota | Descrição | Renderização |
| --- | --- | --- |
| `/` | Página inicial: acolhimento, missão, "como funciona" e CTA | Estática |
| `/busca` | Busca com filtros (texto, especialidade, modalidade); estado refletido na URL (`?q=&especialidade=&modalidade=`) | Dinâmica (resultado inicial no servidor) + fetch no cliente |
| `/profissionais/[id]` | Perfil da pessoa profissional com ação "Solicitar contato" | SSG (`generateStaticParams`) |
| `/api/profissionais` | Mock de API (JSON local) | Route Handler |

## Requisitos do desafio → onde estão

| Requisito | Implementação |
| --- | --- |
| Duas páginas com roteamento | `/` ↔ `/busca` ↔ `/profissionais/[id]` |
| Header e Footer personalizados | `src/components/Header`, `src/components/Footer` (anatomia "Header-Profissional" e "Footer-Desktop-Usuária" do Marsha) |
| Três botões interativos | "Buscar atendimento" (navega), "Limpar filtros" (limpa a busca), "Solicitar contato" (ação com feedback), "Voltar ao topo" (rola e devolve o foco), menu mobile (abre/fecha) |
| Responsividade mobile-first | Breakpoints do Marsha: mobile < 600px, tablet 600–1023px, desktop ≥ 1024px |
| Acessibilidade | Ver seção abaixo |
| Performance | `next/image`, fonte local, páginas estáticas, sem bibliotecas de UI extras |
| Testes (mín. 3 componentes) | Index, Header, Footer, SearchFilters, ProfessionalCard + lógica do mock |
| Mock de API | `/api/profissionais` + `src/lib/professionals.ts` |

## Design System (Marsha)

Os tokens foram transcritos do arquivo Figma **"Guia de Estilo – Marsha P. Johnson"** para `src/styles/theme.ts`:

- **Cores** em dois níveis, como no guia: `primitives` (escalas Emerald, Green, Red, Orange, Blue, Gray de 10 a 80) e tokens semânticos (`color.background.*`, `color.text.*`, `color.border.*`).
- **Tipografia** Nunito: Headline xl 48 / lg 40 / base 32 (bold, 120%) e sm 24 (150%); Text xl 18, base 16, sm 14, xs 12 (150%), com variantes `high` em bold.
- **Espaçamento**: escala `4xs` (2px) → `layout-2xl` (128px).
- **Border radius**: xs 4, sm 8, md 16, lg 24, pill 60, circle 50%.
- **Sombras**: sm, md, lg, inner, header, dropdown (blur/offset/opacidade do guia).
- **Botões**: primário (emerald-60 → hover 70 → pressed 80), secundário (contorno + hover emerald-20), terciário (ghost), estados disabled e foco com anel azul.

## Acessibilidade (WCAG 2.1 AA)

- HTML semântico com landmarks (`header`, `nav`, `main`, `footer`, `role="search"`), hierarquia de títulos sem saltos.
- Atalhos no padrão gov.br como primeiros itens focáveis: **"Ir para o conteúdo [1]"**, **"Ir para o menu [2]"** e **"Ir para o rodapé [3]"**, com `accessKey`. No mobile, o atalho do menu abre o menu e coloca o foco nele.
- Navegação 100% por teclado; foco sempre visível (anel `blue-60` com offset).
- Menu mobile com `aria-expanded`/`aria-controls`, fecha com **Esc** e ao trocar de rota.
- `aria-current="page"` no link ativo e no breadcrumb.
- Contagem de resultados em região viva (`role="status"`, `aria-live="polite"`) — leitores de tela anunciam o resultado de cada filtro.
- Links das redes sociais abrem na mesma aba (e-MAG 1.9) e informam "site externo" em texto visível só para leitores de tela.
- Ícones decorativos com `aria-hidden`; botões só com ícone têm `aria-label`, e links só com ícone têm texto `sr-only`.
- `<noscript>` avisa quais funções dependem de JavaScript.
- Respeita `prefers-reduced-motion`.
- Contraste: textos usam `gray-70/80` e `emerald-60+` sobre fundos claros (AA).

**Teste com leitor de tela (roteiro):** com NVDA (Windows) ou VoiceOver (macOS), navegar por landmarks (`D` no NVDA / rotor no VoiceOver), usar Tab a partir do topo (skip link → logo → menu → CTA), filtrar em `/busca` e verificar o anúncio "N profissionais encontrades", abrir um perfil e acionar "Solicitar contato" (anúncio da confirmação).

## Testes

```bash
npm test
```

| Arquivo | Cobre |
| --- | --- |
| `Button.test.tsx` | clique, teclado (Enter/Espaço), modo link, disabled, ícone oculto do leitor de tela |
| `Header.test.tsx` | landmarks, links, `aria-current`, menu mobile com `aria-expanded` e Esc, abertura pelo atalho `#menu` |
| `Footer.test.tsx` | links institucionais, redes externas na mesma aba com rótulo "site externo", botão voltar ao topo |
| `SkipLink.test.tsx` | atalhos para conteúdo, menu e rodapé com `accessKey` 1/2/3 |
| `Logo.test.tsx` | ids únicos do `<title>` quando há mais de um logo na página |
| `SearchFilters.test.tsx` | campos rotulados, propagação de filtros, "Limpar filtros" habilitado/desabilitado |
| `ProfessionalCard.test.tsx` | `article` nomeado, pronomes/modalidade, link "Ver perfil" com nome único |
| `professionals.test.ts` | busca sem acento, combinação de filtros |

## Decisões técnicas

- **App Router + Server Components nas rotas**, com as views em `src/views` como Client Components (styled-components precisa de contexto React). Os dados vêm do servidor já renderizados, então não há tela em branco nem layout shift.
- **Estado da busca na URL**: links de busca podem ser compartilhados e o botão voltar funciona. A primeira lista vem do servidor; as alterações seguintes consultam `/api/profissionais` com debounce de 250 ms e `AbortController`.
- **Linguagem neutra** ("profissionais encontrades", "Dre.") e exibição de pronomes, coerente com a missão da Lacrei.
- **Fonte auto-hospedada** para evitar requisição a terceiros e reduzir LCP.
- **Headers de segurança** (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) em `next.config.ts`.

## Uso de IA e Refatoração

Usei IA (Claude, via Claude Code) durante o desenvolvimento, sempre com revisão humana. Nenhum token, credencial ou dado pessoal real foi colocado nos prompts (LGPD): os profissionais exibidos são fictícios (`src/data/professionals.json`).

**Fluxo com agentes.** Cada tarefa passou por agentes com papéis separados, coordenados por um agente principal:

1. um **arquiteto** planeja a mudança;
2. um **implementador** escreve o código seguindo as convenções do projeto;
3. um **testador** roda lint, tipos e Jest;
4. um **testador de navegador** percorre os fluxos em 375px e 1280px, com teclado e árvore de acessibilidade;
5. um **revisor** analisa o diff antes de qualquer commit.

O contexto do projeto (arquitetura, convenções e decisões) fica em notas mantidas a cada sessão, para que cada agente parta das mesmas regras. Esses passos de verificação independentes pegam erros que um único passo de geração deixaria passar. Nada entra na `main` sem os testes e o CI passarem.

**Onde a IA foi usada:** estrutura inicial dos componentes, tradução dos tokens do Design System para o tema, testes de componentes, revisão de código e correções a partir do relatório de acessibilidade ASES/e-MAG.

**Falhas e limitações encontradas e como foram corrigidas:**
- **Acessibilidade (WCAG/e-MAG):** o relatório ASES apontou 16 erros críticos (84,29%) no código gerado:
  - `id` duplicado no `<title>` do logo, resolvido com `useId`;
  - `role="list"` redundante nas listas;
  - imagem com `alt=""`;
  - links só com ícone, sem texto;
  - redes sociais abrindo em nova aba;
  - ausência de `<noscript>` e de atalhos de teclado.

  Cada item foi mapeado para a causa no HTML e corrigido.
- **Correção que gerou outra falha:** remover `role="list"` fez as listas voltarem a mostrar marcadores e recuo, porque o reset global dependia desse seletor. Só o teste no navegador detectou isso, e o reset foi movido para todo `ul`/`ol`.
- **Comportamento em telas pequenas:** o atalho "Ir para o menu" não fazia nada no mobile, porque o menu ficava com `display: none`. O revisor apontou o problema: agora o atalho abre o menu e move o foco, e o Esc devolve o foco ao botão.
- **Estilização e validação:** a seta dos selects de filtro precisou de ajuste. A busca ganhou limite de 100 caracteres e passou a ocultar resultados antigos quando a requisição falha.
- **Testes:** os testes gerados não cobriam atalhos nem ids únicos. Foram acrescentados `SkipLink.test.tsx`, `Logo.test.tsx` e o caso do atalho no `Header.test.tsx`.

## Deploy, Preview e Rollback

O deploy usa a integração Git da Vercel:

- **Preview Deploy:** cada push numa branch, e cada PR, gera uma URL própria de preview. A mudança é validada nessa URL (navegação, acessibilidade, layout) antes do merge, sem tocar na produção. O check da Vercel aparece na PR junto com o CI.
- **Produção:** só o merge na `main` publica em produção, e só depois de o CI (`test-and-build`) passar.

**Proposta de rollback.** Se uma versão com problema chegar à produção:

1. **Rollback instantâneo (primeira resposta):**
   - Abra o painel da Vercel, vá em **Deployments**, escolha o último deploy de produção estável e clique em **Instant Rollback**.
   - Pela CLI, use `npx vercel rollback <url-do-deploy-anterior>`.
   - O domínio de produção volta a apontar para um build que já existe, sem rebuild, e a troca é imediata.
   - No plano Hobby, só dá para voltar ao deploy de produção imediatamente anterior. Nos planos pagos, a qualquer deploy de produção anterior.
2. **Correção definitiva no código:** faça `git revert <merge-commit>` numa branch, abra a PR e valide o preview. O merge na `main` gera um novo build de produção, que só assume o domínio depois do passo 3.
3. **Volta ao fluxo normal:**
   - Depois de um rollback, a Vercel deixa de promover automaticamente os novos deploys da `main`.
   - Quando a correção estiver no ar e validada, promova o deploy com **Promote to Production** no painel ou `npx vercel promote <url>`, e o fluxo automático volta.

Um preview aprovado também pode ser promovido direto para produção (`npx vercel promote <url-do-preview>`). Nesse caso a Vercel refaz o build com as variáveis de produção. Isso é útil para recolocar no ar uma versão já testada.

## Estrutura

```
src/
├── app/                    # rotas (App Router)
│   ├── api/profissionais/  # mock de API
│   ├── busca/
│   ├── profissionais/[id]/
│   ├── layout.tsx          # registry SSR + tema + header/footer
│   └── page.tsx
├── components/             # Index, Header, Footer, SearchFilters, ProfessionalCard, Logo…
├── views/                  # telas (client components)
├── data/professionals.json # dados fictícios
├── lib/                    # registry, providers, tipos, regras de filtro
└── styles/                 # theme.ts (tokens Marsha), GlobalStyle
```
