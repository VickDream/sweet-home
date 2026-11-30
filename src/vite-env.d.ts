/// <reference types="vite/client" />

/* El motor (componentes, hooks, utils y config) está en JavaScript a propósito:
   lógica y estilos desacoplados del scaffold. Aquí se declaran esos módulos
   para que `tsc -b` los acepte sin reescribirlos a TypeScript. */

declare module '*.jsx' {
  import type { ComponentType, ReactNode } from 'react'
  const Component: ComponentType<Record<string, unknown> & { children?: ReactNode }>
  export default Component
  export const MenuPage: ComponentType<Record<string, unknown>>
  export const CategoryNav: ComponentType<Record<string, unknown>>
  export const ProductCard: ComponentType<Record<string, unknown>>
  export const ProductCardMeta: ComponentType<Record<string, unknown>>
  export const ItemSheet: ComponentType<Record<string, unknown>>
  export const CartDrawer: ComponentType<Record<string, unknown>>
  export const FulfillmentSelector: ComponentType<Record<string, unknown>>
  export const Icon: ComponentType<Record<string, unknown>>
}
