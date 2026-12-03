# MAS Servicio Automotriz

Website for MAS Servicio Automotriz, a car repair shop. It presents the shop's services, its service process, current promotions with customer reviews, and contact details. Appointments and inquiries go through WhatsApp.

## Stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) for client-side routing
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- [lucide-react](https://lucide.dev) for icons

## Pages

| Route          | Page                                                        |
| -------------- | ----------------------------------------------------------- |
| `/`            | Home                                                        |
| `/Servicio`    | Services                                                    |
| `/promociones` | Promotions and customer reviews (stored in `localStorage`)  |
| `/proceso`     | Step-by-step service process                                |
| `/Contacto`    | Contact form (sends the inquiry via WhatsApp), hours, map   |
| `*`            | 404 page                                                    |

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
src/
  Componente/   Shared components (Navbar, Footer)
  Layouts/      Main layout with navbar and footer
  page/         One component per route
  assets/       Images
```
