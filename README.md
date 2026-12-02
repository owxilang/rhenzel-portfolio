# Rhenzel Bautista — Portfolio

A refined minimalist personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, and `next-themes`. Dark mode is the default, with a light theme available from the header.

## Requirements

- Node.js 20.9 or later
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

Run the production build locally before deployment.

## Customize your content

- **Name, hero, about, contact:** edit `app/page.tsx`.
- **Projects:** edit `data/projects.ts`. Each project supports a title, category, year, description, stack, featured state, and optional live/source URLs.
- **Skills:** edit the `skillGroups` array in `app/page.tsx`.
- **Email:** replace `your.email@example.com` in `app/page.tsx`.
- **Metadata and social preview:** edit `metadata` in `app/layout.tsx`; replace `metadataBase` with the final deployed domain.
- **Theme colors:** edit the CSS variables in `app/globals.css`.
- **Brand mark:** replace `public/favicon.svg`.

Project descriptions are starter content based on the current portfolio brief. Review every detail and replace anything that does not accurately describe your work before publishing.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected Next.js settings and use `npm run build` as the build command.
5. Select **Deploy**.
6. After deployment, update `metadataBase` in `app/layout.tsx` to your production URL and redeploy.

No environment variables are required for this static portfolio starter.

## Engineering notes

- App Router and TypeScript are enabled.
- Theme preference is managed by `next-themes`; the initial theme is dark.
- Components are separated under `components/`, project content under `data/`, and small helpers under `lib/`.
- The design uses semantic sections, visible focus states, reduced-motion support, and responsive layouts.
- External project URLs are intentionally left empty until verified public URLs are available.
