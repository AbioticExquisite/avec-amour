<script>
    let { product } = $props();
</script>

<div class="card bg-base-100 shadow-md">
    <figure>
        {#if product.image}
        <img src={product.image} alt={product.name} class="h-100 w-100 object-cover"/>
            {:else}
            <div class="h-60 w-60 bg-base-300 grid place-items-center">No photo yet</div>
{/if}
    </figure>
    <div class="card-body">
<h2 class="card-title">{product.name}</h2>
<p class="text-lg font-bold">${product.price}</p>
<div>
    <button class="btn btn-neutral w-40">Add to Cart</button>
    <button class="btn btn-accent w-40">Buy Now</button>
</div>
    </div>
</div>
