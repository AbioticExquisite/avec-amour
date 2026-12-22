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
<h2 class="card-title">
    <a href="/product/{product.id}" class="link link-hover">{product.name}</a>
</h2>
<p class="text-lg font-bold">${product.price}</p>
    </div>
    <div class="p-3">
        <button class="btn btn-neutral" disabled>Add to Cart</button>
        <button class="btn btn-accent" disabled>Buy Now</button>
    </div>
</div>
