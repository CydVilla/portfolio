# Cyd Villavicencio Portfolio

My portfolio site, live at [cydvilla.netlify.app](https://cydvilla.netlify.app/). Built with Vite, React, TypeScript and Chakra UI.

## Run it

You need Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Edit it

- **Projects:** `src/data/projects.ts`. The first three are featured on the home page. Screenshots go in `public/assets/projects/` at 960x600.
- **Photos:** run `scripts/add-photos.sh`, which resizes them and strips GPS data, then add an entry in `src/data/photos.ts`.
- **Articles:** `src/data/articles.ts`.
- **Reviews widget:** the home page embeds a [StellaFrame](https://stellaframe.com) widget through `src/components/StellaFrameWidget.tsx`. Change its look in the StellaFrame dashboard.
- **Theme:** `src/styles/theme.ts`.

Remove metadata from any other photo before adding it. Camera files often carry GPS coordinates.

## Deploy

Netlify runs `npm run build` and publishes `dist`.

## License

MIT
