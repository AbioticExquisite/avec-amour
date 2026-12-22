<script>
    import ProductCard from '#lib/ProductCard.svelte'
    let { data } = $props();
</script>

<h1 class=text-3xl>Products</h1>

<p>We have {data.products.length} products</p>


{#if data.products.length === 0}
<br>
<p class="text-xl text-error">No results found for "{data.q}"</p>
{:else}
<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
    {#each data.products as product}
    <li>
        <ProductCard {product} />
    </li>
{/each}
</div>
{/if}

