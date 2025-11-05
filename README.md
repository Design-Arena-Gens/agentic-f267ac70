# Switzerland Federal Hub

A precision-crafted Next.js application that presents an official information hub for the Swiss Confederation. The site embraces Swiss graphic design principles (clarity, balance, typographic rigor) while offering structured content about national institutions, services, legislation, and support channels.

## Features

- Multi-page layout (Home, Government, Services, Laws & Data, About, Contact) with a consistent navigation, search overlay, and language switcher.
- Tailwind CSS-powered design system with custom motifs: grid backdrops, orbit visualization, and elevated cards highlighting national data.
- Accessible content blocks covering announcements, service clusters, legal transparency, national strategy, and contact resources.
- Reusable components for navigation, page hero sections, footer, and interactive search results.

## Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) for utility-first styling
- [TypeScript](https://www.typescriptlang.org/) for type safety

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the experience. Edit files inside `src/app` to tailor content or extend functionality.

## Production Build

```bash
npm run build
npm start
```

The production server listens on port 3000 by default.

## Deployment

The project is ready for deployment on Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-f267ac70
```

After deployment, verify availability:

```bash
curl https://agentic-f267ac70.vercel.app
```

---

Crafted with a focus on precision, trust, and inclusive access—hallmarks of Switzerland.
