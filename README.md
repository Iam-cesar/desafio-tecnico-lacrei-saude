# Lacrei Saúde – Desafio Técnico Front-end

Aplicação com duas páginas principais conectadas por roteamento — **acolhimento/missão** e **busca de atendimento** (com página de detalhes da pessoa profissional) — seguindo o **Marsha Design System** da Lacrei Saúde, com foco em acessibilidade, responsividade e performance.

- **Deploy:** https://desafio-tecnico-lacrei-saude-zeta.vercel.app
- **Repositório:** https://github.com/Iam-cesar/desafio-tecnico-lacrei-saude

<img width="1486" height="981" alt="image" src="https://github.com/user-attachments/assets/c5a70f3a-1769-46db-9e39-998a607cbe53" />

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

Usei IA (Claude) como apoio no desenvolvimento, sempre com revisão minha. Nenhuma senha, chave de acesso ou dado pessoal real foi compartilhado com a ferramenta (LGPD), e os profissionais exibidos no site são fictícios.

**Como trabalhei:** dividi o trabalho entre "agentes" de IA com papéis diferentes, como numa equipe. Um planeja, outro escreve o código, outro testa, outro usa o site como uma pessoa usaria e outro revisa tudo antes de salvar. Cada etapa confere a anterior, e nada vai para o ar sem passar nos testes.

**Onde a IA errou e como corrigi:**
- **Acessibilidade:** uma avaliação do governo (ASES/e-MAG) encontrou 16 problemas graves, por exemplo imagem sem descrição, ícones sem texto para leitores de tela e falta de atalhos de teclado. Corrigi todos.
- **Visual:** uma dessas correções desalinhou listas do site. O teste no navegador percebeu, e eu ajustei.
- **Celular:** um atalho de teclado não funcionava em telas pequenas. A revisão apontou, e eu corrigi.
- **Testes:** faltavam testes para essas partes, e eu os incluí.

## Publicação e Rollback

- **Prévia antes de publicar:** cada mudança ganha um link de prévia na Vercel, onde é testada antes de ir para o site oficial.
- **Publicação segura:** o site oficial só é atualizado depois que todos os testes passam.
- **Rollback:** se algo der errado, a Vercel volta o site para a versão anterior com um clique e em segundos (Instant Rollback). Depois, o problema é corrigido com calma e a nova versão passa de novo pela prévia antes de voltar ao ar.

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
