# Instalando o Viming

`viming` roda em Node.js `^22.22.3 || ^24.15.0 || >=26` com npm; a versão fixada está em `.tool-versions`. A partir de um clone, o caminho mais curto é:

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. O app é um build estático do Angular: `npm run build` gera `dist/`, que qualquer servidor estático pode servir. O inventário de dependências está em [`docs/dependencies.md`](../../dependencies.md).

Fontes empacotadas: Source Serif 4 (Adobe) e Fragment Mono, ambas sob a SIL Open Font License 1.1 — veja [`public/fonts/OFL.txt`](../../../public/fonts/OFL.txt).
