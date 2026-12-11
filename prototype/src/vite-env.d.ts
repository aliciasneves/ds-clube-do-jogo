/// <reference types="vite/client" />

// O projeto não instala @types/react-dom; isto basta para o ponto de entrada.
declare module 'react-dom/client' {
  import type { ReactNode } from 'react';
  export function createRoot(container: Element): { render(children: ReactNode): void; unmount(): void };
}
