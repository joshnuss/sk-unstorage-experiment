<script lang="ts">
  import type { PageProps } from "./$types"

  let { data }: PageProps = $props()
</script>

<h1>Welcome to SvelteKit</h1>

<pre>cart = {JSON.stringify(data.cart, null, 2)}</pre>
