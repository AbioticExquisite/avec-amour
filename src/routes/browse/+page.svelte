<script>
    let { data } = $props();
</script>

<h1 class=text-3xl>Products</h1>
<p>"Products coming soon!"</p>

<p>We have {data.products.length} products</p>


<li>
    {#each data.products as product}
    <li>{product.name}: ${product.price}</li>
    {/each}
</li>