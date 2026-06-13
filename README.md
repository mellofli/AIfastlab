# AI Fast Lab Landing Page

Landing page institucional da **AI FAST LAB Ltda.** — Inteligência Artificial, automação, processos automatizados e estratégia operacional pragmática.

## Node Recomendado

- **Node.js:** versão 22.12.0 ou superior

## Como Instalar

Instale todas as dependências do projeto:
```bash
npm install
```

## Como Rodar Local

Inicie o servidor de desenvolvimento local:
```bash
npm run dev
```

## Como Gerar Build

Gere a versão estática otimizada para produção:
```bash
npm run build
```

## Como Visualizar Build

Visualize a versão de produção gerada localmente:
```bash
npm run preview
```

## Como Publicar no Netlify

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- Configuração de cabeçalhos de segurança incluída e automatizada via arquivo `public/_headers`.

## Como Publicar na Vercel

- **Build command:** `npm run build`
- **Output directory:** `dist`
- Cabeçalhos de segurança configurados via arquivo `vercel.json` na raiz do projeto.
