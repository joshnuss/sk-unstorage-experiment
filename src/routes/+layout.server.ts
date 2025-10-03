import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = async ({ locals }) => {
  const cart = await locals.storage.get('cart:123')

  return { cart }
}
