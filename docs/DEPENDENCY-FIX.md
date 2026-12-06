# Dependency compatibility fix

The project uses the current compatible Vite 8 toolchain. The dependency ranges are aligned as follows:

- `vite`: `^8.0.0`
- `@vitejs/plugin-react`: `^6.3.1` (Vite 8 peer range)
- `@tailwindcss/vite` and `tailwindcss`: `^4.2.2` (Vite 8 support)
- `@tanstack/react-start`: `^1.120.5` (resolves to the current Start release, which requires Vite 8)
- `@netlify/vite-plugin-tanstack-start`: `^1.3.20` (requires TanStack Start >=1.132.0)

Node is pinned to `22.12.0` in `.nvmrc`, which meets the Vite 8 and React plugin engine requirements.

After extracting this project, from its root run:

```bash
nvm use
rm -rf node_modules package-lock.json
npm install
npm run build
```

Do not use `--force` or `--legacy-peer-deps`; the manifest is intended to resolve without bypassing peer checks.
