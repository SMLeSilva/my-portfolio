<p align="center">
  <img src="assets/header.svg" alt="Samuel Rodrigues — portfólio" width="100%">
</p>

<p align="center">
  <strong><a href="https://smlesilva.vercel.app">smlesilva.vercel.app</a></strong>
</p>

<p align="center">
  Meu portfólio pessoal: projetos, experiência, formação e contato, numa página<br>
  editorial direta — tipografia grande, fundo off-white e preto, sem enfeite.
</p>

<p align="center">
  <a href="https://smlesilva.vercel.app">
    <img src="assets/site.png" alt="Página inicial do portfólio" width="100%">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-111111?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-111111?style=flat-square&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Vite-111111?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-111111?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>

---

## O que o site mostra

- **Projetos em destaque** — motor de risco de crédito com LLM, catálogo e painel para loja real de semijoias, auditoria automática de acessibilidade (base do meu TCC), app do NASA Space Apps e sistema de gestão de equipe, cada um com demo e código.
- **Experiência** — coordenação de TI na Atria Junior (12 pessoas, 4 projetos) e trajetória técnica.
- **Formação** — Sistemas de Informação na Unicamp e técnico em Eletroeletrônica (ETEC).
- **Contato** — formulário e links diretos, com horário de Brasília ao vivo no rodapé.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | React 19 + TypeScript |
| Build | Vite 7 |
| Estilo | Tailwind CSS |
| Animação | Framer Motion |
| Ícones | Lucide React |
| Deploy | Vercel |

Os dados do site (projetos, experiências, habilidades) ficam em arquivos de constantes tipados em `src/constants/`, separados dos componentes — atualizar o conteúdo não exige mexer na interface.

## Como rodar localmente

Pré-requisito: Node.js 18+.

```bash
git clone https://github.com/SMLeSilva/portfolio.git
cd portfolio
npm install
npm run dev
```

O Vite sobe o site em `http://localhost:5173`.

Outros scripts:

```bash
npm run build    # typecheck + build de produção em dist/
npm run preview  # serve o build de produção localmente
npm run lint     # ESLint
```

## Estrutura

```
src/
  components/   seções da página (hero, projetos, experiência, rodapé…)
  constants/    conteúdo tipado: projetos, experiências, formação, habilidades
  App.tsx       composição da página
public/
  projects/     capturas dos projetos em destaque
assets/
  header.svg    cabeçalho deste README
  site.png      captura da página inicial
```

## Licença

[MIT](LICENSE) — o código pode ser reutilizado; o conteúdo (textos, capturas e dados pessoais) é meu.
