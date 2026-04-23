# ☕ Sora Café

> Landing page premium para cafeteria artesanal — experiência visual imersiva com microinterações refinadas.

![Next.js](https://img.shields.io/badge/Next.js-15.2.8-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38BDF8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.x-FF0055?style=flat-square&logo=framer)

---

## Visão Geral

O Sora Café é um projeto de portfólio de alto nível que simula a landing page de uma cafeteria premium. O objetivo é proporcionar uma **experiência sensorial através da tela** — com animações táteis, layout sofisticado e uma identidade visual cozy que faz o usuário sentir que entrou em uma cafeteria aconchegante.

---

## Funcionalidades

- **Hero section** com parallax, headline animada palavra por palavra e estatísticas da marca
- **Menu interativo** com filtros por categoria e tab animada via `layoutId`
- **Carrinho completo** — drawer lateral com spring physics, controle de quantidade, total dinâmico e persistência via localStorage
- **Dark mode cozy** — paleta escura mantendo a identidade visual da marca
- **Cursor customizado** com lag suave e expansão em hover (desktop)
- **Animação de vapor** em CSS puro saindo da xícara SVG
- **Scroll reveal** com stagger em todas as seções
- **Seção de depoimentos** com scroll horizontal snap
- **Navbar** com glassmorphism ao rolar a página

---

## Stack

| Tecnologia | Uso |
|---|---|
| Next.js 15 (App Router) | Framework principal |
| TypeScript | Tipagem estrita |
| Tailwind CSS | Estilização utilitária com tema customizado |
| Framer Motion | Animações e microinterações |
| Zustand | Gerenciamento de estado do carrinho |
| Lucide React | Ícones |

---

## Estrutura do Projeto

```
sora-cafe/
├── public/
│   └── logo.png
├── src/
│   ├── app/
│   │   ├── globals.css       # Variáveis CSS, dark mode, keyframes
│   │   ├── layout.tsx        # Root layout com metadados
│   │   └── page.tsx          # Composição de todas as seções
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx    # Botão com spring physics
│   │   │   └── Badge.tsx     # Badge reutilizável
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Menu.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── SteamAnimation.tsx
│   │   └── CustomCursor.tsx
│   ├── store/
│   │   └── cartStore.ts      # Zustand + localStorage
│   ├── hooks/
│   │   ├── useScrollAnimation.ts
│   │   └── useTheme.ts
│   ├── data/
│   │   ├── menuData.ts       # 12 produtos com imagens
│   │   └── tracksData.ts     # Playlist lo-fi mock
│   └── types/
│       └── index.ts
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## Como Rodar

**Pré-requisitos:** Node.js 18+

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Acessar
# http://localhost:3000
```

```bash
# Build de produção
npm run build
npm start
```

---

## Design System

| Token | Valor | Uso |
|---|---|---|
| `coffee` | `#6F4E37` | Cor primária |
| `parchment` | `#F9E7D9` | Background principal |
| `cream` | `#FFF8F2` | Background secundário |
| `beige` | `#EAD7C3` | Bordas e superfícies |
| `espresso` | `#2C1A0E` | Texto principal |

**Tipografia:** Poppins (400 / 500 / 600 / 700)

---

## Licença

Projeto de portfólio. Uso livre para fins educacionais e de referência.
