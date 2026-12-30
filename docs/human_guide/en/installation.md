# Installing Viming

`viming` runs on Node.js `^22.22.3 || ^24.15.0 || >=26` with npm; the pinned version is in `.tool-versions`. From a clone, the shortest path is:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The app is a static Angular build: `npm run build` writes `dist/`, which any static server can host. The dependency inventory is in [`docs/dependencies.md`](../../dependencies.md).

Bundled fonts: Source Serif 4 (Adobe) and Fragment Mono, both under the SIL Open Font License 1.1 — see [`public/fonts/OFL.txt`](../../../public/fonts/OFL.txt).
