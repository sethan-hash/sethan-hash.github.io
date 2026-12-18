import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base works out of the box with HashRouter for GitHub Pages.
  // Alternatively, use:
  //   base: '/'               -> for a user/org repo (https://sethan-hash.github.io/)
  //   base: '/<repo-name>/'   -> for a project repo (https://sethan-hash.github.io/<repo-name>/)
  base: './',
  plugins: [react()],
});
