# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```

## Deploy to Cloudflare

Run `npm ci` and `npm run build` from the verified main revision, then run
`npx wrangler@4.161.0 deploy --no-autoconfig`. Only files under dist/ are
published. The application runs its models in the browser.

The browser worker uses Transformers.js 3.8.1 for native Float16Array support
in Chrome's WebGPU implementation. The postbuild script keeps the previous
Hetzner asset URLs available for bookmarked links and cached HTML.

The postbuild runs in Node with Effect's file system service. It validates the
three expected outputs before copying any aliases. Effect is a build dependency
and does not run in the browser. Use `npm run check:port` for strict typing,
lint, formatting and filesystem integration tests. See the
[version-matched Effect source](https://github.com/Effect-TS/effect/tree/b16fde22dd9ade441a56c0b05006b171cf3a31a8/packages/effect).
