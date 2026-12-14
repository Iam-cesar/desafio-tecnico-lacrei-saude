# Lacrei Saúde – Desafio Técnico Front-end

Aplicação com duas páginas principais conectadas por roteamento — **acolhimento/missão** e **busca de atendimento** (com página de detalhes da pessoa profissional) — seguindo o **Marsha Design System** da Lacrei Saúde, com foco em acessibilidade, responsividade e performance.

- **Deploy:** `https://<seu-projeto>.vercel.app` _(preencher após o deploy)_
- **Repositório:** `https://github.com/<seu-usuario>/lacrei-saude-desafio-front`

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

Os tokens foram transcritos do arquivo Figma **"Guia de Estilo – Marsha P. Johnson"** (acesso apenas de visualização) para `src/styles/theme.ts`:

- **Cores** em dois níveis, como no guia: `primitives` (escalas Emerald, Green, Red, Orange, Blue, Gray de 10 a 80) e tokens semânticos (`color.background.*`, `color.text.*`, `color.border.*`).
- **Tipografia** Nunito: Headline xl 48 / lg 40 / base 32 (bold, 120%) e sm 24 (150%); Text xl 18, base 16, sm 14, xs 12 (150%), com variantes `high` em bold.
- **Espaçamento**: escala `4xs` (2px) → `layout-2xl` (128px).
- **Border radius**: xs 4, sm 8, md 16, lg 24, pill 60, circle 50%.
- **Sombras**: sm, md, lg, inner, header, dropdown (blur/offset/opacidade do guia).
- **Botões**: primário (emerald-60 → hover 70 → pressed 80), secundário (contorno + hover emerald-20), terciário (ghost), estados disabled e foco com anel azul.

Observações:
- O arquivo tem exportação desabilitada; por isso o logotipo foi **recriado em SVG** (`src/components/Logo`). Basta substituir pelo SVG oficial quando disponível.
- `orange-90` (texto de aviso) foi estimado visualmente.

## Acessibilidade (WCAG 2.1 AA)

- HTML semântico com landmarks (`header`, `nav`, `main`, `footer`, `role="search"`), hierarquia de títulos sem saltos.
- Link **"Pular para o conteúdo"** como primeiro item focável.
- Navegação 100% por teclado; foco sempre visível (anel `blue-60` com offset).
- Menu mobile com `aria-expanded`/`aria-controls`, fecha com **Esc** e ao trocar de rota.
- `aria-current="page"` no link ativo e no breadcrumb.
- Contagem de resultados em região viva (`role="status"`, `aria-live="polite"`) — leitores de tela anunciam o resultado de cada filtro.
- Links externos das redes informam "site externo – abrirá uma nova janela" (texto exigido no guia do Footer) e usam `rel="noopener noreferrer"`.
- Ícones decorativos com `aria-hidden`; botões só com ícone têm `aria-label`.
- Respeita `prefers-reduced-motion`.
- Contraste: textos usam `gray-70/80` e `emerald-60+` sobre fundos claros (AA).

**Teste com leitor de tela (roteiro):** com NVDA (Windows) ou VoiceOver (macOS), navegar por landmarks (`D` no NVDA / rotor no VoiceOver), usar Tab a partir do topo (skip link → logo → menu → CTA), filtrar em `/busca` e verificar o anúncio "N profissionais encontrades", abrir um perfil e acionar "Solicitar contato" (anúncio da confirmação).

## Resultados do Lighthouse

Medidos localmente sobre o build de produção (`npm run build && npm start`), Lighthouse 12, Chrome headless:

| Página | Perf. (mobile) | Perf. (desktop) | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- | --- |
| `/` | 96 | 100 | 100 | 100 | 100 |
| `/busca` | 96 | 100 | 100 | 100 | 100 |
| `/profissionais/2` | 97 | 100 | 100 | 100 | 100 |

## Testes

```bash
npm test
```

| Arquivo | Cobre |
| --- | --- |
| `Button.test.tsx` | clique, teclado (Enter/Espaço), modo link, disabled, ícone oculto do leitor de tela |
| `Header.test.tsx` | landmarks, links, `aria-current`, menu mobile com `aria-expanded` e Esc |
| `Footer.test.tsx` | links institucionais, redes externas (`target`/`rel`/rótulo), botão voltar ao topo |
| `SearchFilters.test.tsx` | campos rotulados, propagação de filtros, "Limpar filtros" habilitado/desabilitado |
| `ProfessionalCard.test.tsx` | `article` nomeado, pronomes/modalidade, link "Ver perfil" com nome único |
| `professionals.test.ts` | busca sem acento, combinação de filtros |

## Deploy (Vercel)

1. Suba o repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O framework Next.js é detectado sem configuração extra.
3. Cada push na `main` gera deploy de produção; cada Pull Request gera um **Preview Deploy** com URL própria.

Alternativa via CLI: `npx vercel` (preview) e `npx vercel --prod` (produção).

## Proposta de rollback

1. **Rollback instantâneo (preferencial):** no painel da Vercel → *Deployments* → escolher o último deploy saudável → **"Instant Rollback"** (ou `npx vercel rollback <url-do-deploy>`). Não exige novo build.
2. **Preview antes de produção:** toda mudança entra por Pull Request; o Preview Deploy é validado (Lighthouse + teste manual) antes do merge.
3. **Rollback por código:** `git revert <commit>` + push na `main`, gerando novo deploy com a versão anterior — mantém histórico auditável.
4. A CI (GitHub Actions) bloqueia merges com tipos, testes ou build quebrados.

## Decisões técnicas

- **App Router + Server Components nas rotas**, com as views em `src/views` como Client Components (styled-components precisa de contexto React). Os dados vêm do servidor já renderizados, então não há tela em branco nem layout shift.
- **Estado da busca na URL**: links de busca podem ser compartilhados e o botão voltar funciona. A primeira lista vem do servidor; as alterações seguintes consultam `/api/profissionais` com debounce de 250 ms e `AbortController`.
- **Linguagem neutra** ("profissionais encontrades", "Dre.") e exibição de pronomes, coerente com a missão da Lacrei.
- **Fonte auto-hospedada** para evitar requisição a terceiros e reduzir LCP.
- **Headers de segurança** (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) em `next.config.ts`.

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

## Uso de IA e Refatoração

> Preencha esta seção com o seu relato. Sugestão de estrutura:

- **Onde a IA foi usada:** (ex.: geração do esqueleto do projeto, transcrição dos tokens do Figma, rascunho dos testes e deste README).
- **Falhas/limitações encontradas:** (ex.: a navegação ficava oculta no jsdom e o teste falhava; `useSearchParams` fazia a lista renderizar só no cliente, gerando CLS de 0,22 no Lighthouse; um card usava `h3` logo após o `h1`, quebrando a hierarquia de títulos).
- **Como foi refatorado:** (ex.: resultado inicial passou a vir do servidor via `searchParams`, zerando o CLS; inclusão de um `h2` oculto "Resultados da busca"; testes ajustados para abrir o menu antes de verificar a navegação).
- Nenhum token, credencial ou dado pessoal real foi inserido em prompts (LGPD). Todos os dados de profissionais são fictícios.
