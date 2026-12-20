# Marcelo Luciano Filho · Portfólio

Portfólio profissional de **Marcelo Luciano Filho**, analista de sistemas (ERP Odoo, Python, SQL e React) em Florianópolis.

Site: https://portfolio-marcelo-filho.vercel.app/

## O que tem no site

- **Apresentação:** cargo, o que faço e acesso direto ao currículo em PDF, ao LinkedIn e ao GitHub.
- **Trajetória:** da bancada de montagem à análise de sistemas, com a promoção interna em destaque.
- **Áreas de atuação:** análise de sistemas, ERP e integrações, interfaces em React, infraestrutura Linux, IA e gestão do conhecimento. A lista pode ser filtrada pela busca ou pelo teclado (setas, ou as letras A a E).
- **Experiência:** cargos agrupados por empresa.
- **Resultados:** base de conhecimento criada no suporte técnico. Só números documentados.
- **Projetos:** BohTreinar, BohComprar e este portfólio. Cada um com problema, solução, minha parte, arquitetura, desafios, aprendizado e estado.
- **Competências, formação, certificações e contato.**
- **Tema claro e escuro:** segue o sistema e guarda a escolha manual. Não pisca na carga.

## Arquitetura

Uma fonte de dados só: `src/data/profile.js`. Dela saem:

| Saída | Arquivo | Como |
| --- | --- | --- |
| Página | `src/components/*` | Componentes React importam `profile` |
| Currículo em PDF | `api/cv.js` | Função Node na Vercel com `pdf-lib`; `?download=1` baixa o arquivo |
| Imagem de compartilhamento | `api/og.jsx` | `@vercel/og` no runtime edge, com a fonte Chivo embutida (`api/_fonts/`) |
| Dados em JSON | `/resume.json` | Gerado no build por um plugin em `vite.config.js` |

O arquivo de dados contém somente informação pública: sem telefone, documentos ou nomes de ferramentas internas de empresas.

### Tema

- Um script no `<head>` do `index.html` aplica a classe `.dark` antes da primeira pintura.
- `src/hooks/useTheme.js` alterna o tema e grava a escolha em `localStorage` (chave `tema`).
- Se a escolha for igual à preferência do sistema, ela é apagada e a página volta a seguir o sistema.
- As cores são variáveis CSS em `src/index.css`, ligadas ao Tailwind 4 por `@theme inline` e `@custom-variant dark`.

### Movimento

- `src/hooks/useReveal.js` usa `IntersectionObserver` para revelar as seções em sequência.
- O vídeo do BohTreinar só toca quando está visível.
- Tudo respeita `prefers-reduced-motion`, e o conteúdo continua visível sem JavaScript.

## Stack

React 19, Vite 7, Tailwind CSS 4, lucide-react, pdf-lib, @vercel/og e deploy na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

```bash
npm run build && npm run lint
```

`/api/cv` e `/api/og` são funções da Vercel. Para testá-las localmente use `vercel dev`; o `vite preview` serve só a página e o `/resume.json`.

## Estrutura

```
api/
  cv.js            currículo em PDF
  og.jsx           imagem Open Graph
  _fonts/          Chivo (licença OFL)
public/
  projetos/        capturas reais dos projetos
  marcelo.webp     foto
src/
  data/profile.js  fonte única de dados
  hooks/           useTheme, useReveal
  components/      Hero, Story, Areas, Experience, Results, Projects, About, Contact, Footer
```
