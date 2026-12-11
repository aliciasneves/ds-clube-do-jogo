/// <reference types="vite/client" />

// O projeto não instala @types/react-dom; isto cobre o que o design system usa (o portal do Drawer).
declare module 'react-dom' {
  import type { ReactNode, ReactPortal } from 'react';
  export function createPortal(children: ReactNode, container: Element | DocumentFragment, key?: string | null): ReactPortal;
}
