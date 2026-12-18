
<script>
    import ProductCard from '#lib/ProductCard.svelte'
    let { data } = $props();
</script>

<h1 class="text-3xl">Avec Amour</h1>

<p>An online store selling self-made and self-designed items for anywhere and everyday use.</p>
<br>
<h2 class="text-2xl">Featured</h2>

{#if data.products.length === 0}
<br>
<p class=text-xl>Products in progress... come back soon!</p>
{:else}
<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
    {#each data.products as product}
    <li>
        <ProductCard {product} />
    </li>
{/each}
</div>
{/if}