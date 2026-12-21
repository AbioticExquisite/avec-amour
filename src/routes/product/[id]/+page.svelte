<script>
    let { data } = $props();
</script>

<div class="card card-side bg-base-100 shadow-sm">
  <figure>
  {#if data.product.image}
    <img
      src={data.product.image} alt={data.product.name} class="h-100 w-100 object-cover" />
      {:else}
        <div class="h-60 w-60 bg-base-300 grid place-items-center">No photo yet</div>
{/if}
  </figure>
  <div class="card-body">
    <h2 class="card-title">{data.product.name}</h2>
    <p>{data.product.description}</p>
        <p class="text-2xl">${data.product.price}</p>
    <p></p>
    <div class="card-actions justify-end">
      <button class="btn btn-neutral" disabled>Add to Cart</button>
      <button class="btn btn-accent" disabled>Buy Now</button>
    </div>
  </div>
</div>