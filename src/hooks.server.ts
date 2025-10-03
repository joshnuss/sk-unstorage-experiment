import type { Handle } from '@sveltejs/kit'
import { createStorage } from 'unstorage'
import fsDriver from 'unstorage/drivers/fs'

const driver = fsDriver({ base: '.tmp' })
const storage = createStorage<StorageDef>({
  driver
})

await storage.set('cart:123', {
  id: '123',
  total: 1999,
  items: [
    { id: 't-shirt', name: 'T-Shirt', price: 1999 }
  ]
})

export const handle: Handle = ({ event, resolve }) => {
  event.locals.storage = storage

  return resolve(event)
}
