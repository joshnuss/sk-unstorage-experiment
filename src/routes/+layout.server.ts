import type { LayoutServerLoad } from './$types'
import { storage } from '$lib/storage'

export const load: LayoutServerLoad = async () => {
  const cart = await storage.get('cart:123')

  return { cart }
}
