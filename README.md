# Preto & Branco Motel — Landing Page

Landing page em React + Vite com Tailwind v4, apresentando suítes, tour 360°, sex shop e localização.

## Requisitos
- Node.js 18+ (testado com 24)
- npm

## Como rodar
```bash
npm install
npm run dev
```
Build de produção:
```bash
npm run build
```
Preview do build:
```bash
npm run preview
```

## Scripts principais
- `npm run dev` — inicia o Vite (porta 3000, host 0.0.0.0)
- `npm run build` — gera `dist/`
- `npm run preview` — serve o build
- `npm run clean` — remove `dist` (compatível com Windows)
- `npm run lint` — `tsc --noEmit`

## Estrutura
- `src/components/` — Navbar, Footer, LogoMark etc.
- `src/sections/` — Hero, Gallery, History, Suites360, SexShop, Location
- `src/constants.ts` — dados de suítes, produtos e linha do tempo
- `public/images/` — logo e assets locais (suítes, galeria, sex shop)

## Logo e identidade
- Logo em `public/images/logo.png`
- Componente reutilizável `LogoMark` em `src/components/LogoMark.tsx` (variantes `primary` e `badge`, com tagline)

## Observações
- As imagens das suítes e sex shop estão locais em `public/images/`; substitua pelos seus arquivos se necessário.
- Vite emite aviso de chunk >500 kB; pode ser ignorado ou tratado com code-splitting futuro.
