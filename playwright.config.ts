import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, // Corre los tests al mismo tiempo para ahorrar tiempo
  reporter: 'html',    // Genera reportes interactivos automáticos
  use: {
    baseURL: 'https://jsonplaceholder.typicode.com', // URL Base del backend
    extraHTTPHeaders: {
      'Content-type': 'application/json; charset=UTF-8',
    },
  },
});