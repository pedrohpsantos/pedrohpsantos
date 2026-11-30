import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
export default defineConfig([
  ...nextVitals, ...nextTypeScript,
  // Pages use native document navigation for static hosting, hash targets and scroll restoration.
  { rules: { '@next/next/no-html-link-for-pages': 'off' } },
  globalIgnores(['out/**', '.next/**', 'next-env.d.ts']),
]);
