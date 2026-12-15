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
{#if product.image}  
<img src={product.image} alt={product.name} class="w-32"/>
{:else}
<div class="w-32 h-32 bg-base-300 grid place-items-center">No photo yet</div>
{/if}
{/each}
</ul>
{/if}

