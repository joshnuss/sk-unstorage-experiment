// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import { Storage } from 'unstorage'

declare global {
  type Item = {
    id: string
    name: string
    price: number
  }

  type Cart = {
    id: string
    total: number
    items: Item[]
  }

  type StorageDef = {
    items: {
      [k in `cart:${string}`]: Cart
    }
  }

  namespace App {
    // interface Error {}
    interface Locals {
      storage: Storage<StorageDef>
    }
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }
}

export {}
