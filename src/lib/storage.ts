import { createStorage } from 'unstorage'
import fsDriver from 'unstorage/drivers/fs'

export type Item = {
  id: string
  name: string
  price: number
}

export type Cart = {
  id: string
  total: number
  items: Item[]
}

export type StorageDef = {
  items: {
    [k in `cart:${string}`]: Cart
  }
}

const driver = fsDriver({ base: '.tmp' })

export const storage = createStorage<StorageDef>({
  driver
})

await storage.set('cart:123', {
  id: '123',
  total: 1999,
  items: [
    { id: 't-shirt', name: 'T-Shirt', price: 1999 }
  ]
})

