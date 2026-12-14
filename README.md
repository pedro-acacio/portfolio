# Portfolio · Pedro Acácio

Portfolio and résumé, featuring the projects built so far: Eu Que Me Vejo, Mahut Arquitetura, Hifive Discos & Bar,
Amora · Papelaria Afetiva, FJ Barbearia, Blu Cookies Box, NestWise and Volver.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + [Tailwind CSS v4](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for icons
- Hash-based routing (`#/projeto/<slug>`), so it works on any static hosting

## Running locally

```bash
npm install
npm run dev
```

## Adding a project

1. Add an object to `PROJETOS` in `src/data.js` (name, type, summary,
   challenge, deliverables, stack, palette, fonts, card colors, url).
2. Put the screenshots in `public/shots/<slug>.webp` (1440×900) and
   `public/shots/<slug>-mobile.webp` (390×844).

The grid, filters and project page are generated automatically.

## Contact

Fill in `email`, `whatsapp`, `linkedin` and `instagram` in `PERFIL` (`src/data.js`) for the
buttons to appear in the contact section; empty fields stay hidden.
