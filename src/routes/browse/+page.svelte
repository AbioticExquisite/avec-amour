<script>
    let { data } = $props();
</script>

<h1 class=text-3xl>Products</h1>

<p>We have {data.products.length} products</p>

{#if data.products.length === 0}
<br>
<p class=text-xl>Products in progress... come back soon!</p>
{:else}
<ul>
    {#each data.products as product}
    <li>{product.name}: ${product.price}</li>
    {/each}
</ul>
{/if}