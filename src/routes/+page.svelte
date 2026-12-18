
<script>
    import ProductCard from '#lib/ProductCard.svelte'
    let { data } = $props();
</script>

<h1 class="text-3xl">Avec Amour</h1>

<p>An online store selling self-made and self-designed items for anywhere and everyday use.</p>
<br>
<h2 class="text-2xl">Featured</h2>

<!--1. Review missing-->
<!--2. Discount portion-->
<!--3. Centered pictures all in one background-->

<div class="bg-color-base-100 item-center">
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
</div>

<div class="card bg-color-base-100 bg-base-100 shadow-sm">
<h1 class="text-3xl">Reviews</h1>
<div class="rating">
  <input class="mask mask-star-2 bg-orange-400" aria-label="1 star" />
  <input class="mask mask-star-2 bg-orange-400" aria-label="2 star" />
  <input class="mask mask-star-2 bg-orange-400" aria-label="3 star" />
  <input class="mask mask-star-2 bg-orange-400" aria-label="4 star" />
  <input class="mask mask-star-2 bg-orange-400" aria-label="5 star" aria-current="true"/>
</div>

<div class="carousel w-full">
  <div id="slide1" class="carousel-item relative w-full">
    <p class="text-2xl">fdsmkfd</p>
    <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" class="btn btn-circle">❮</a>
      <a href="#slide2" class="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" class="carousel-item relative w-full">
    <img
      alt="Tailwind CSS slide example"
      src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
      class="w-full" />
    <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" class="btn btn-circle">❮</a>
      <a href="#slide3" class="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" class="carousel-item relative w-full">
    <img
      alt="Tailwind CSS slide example"
      src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
      class="w-full" />
    <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" class="btn btn-circle">❮</a>
      <a href="#slide4" class="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide4" class="carousel-item relative w-full">
 <p class="text-3xl">fnjad</p>
    <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" class="btn btn-circle">❮</a>
      <a href="#slide1" class="btn btn-circle">❯</a>
    </div>
  </div>
</div>
</div>