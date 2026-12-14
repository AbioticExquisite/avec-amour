
<script>
    let { data } = $props();
</script>

<h1 class="text-3xl">Avec Amour</h1>

<p>An online store selling self-made and self-designed items for anywhere and everyday use.</p>
<br>
<h2 class="text-2xl">Featured</h2>

<pre>{JSON.stringify(data.products, null, 2)}</pre>

<p>
    {data.products[0].image}
    {data.products[0].id}
    {data.products[0].name}:
    ${data.products[0].price}
</p>

<p>
    {data.products[1].image}
    {data.products[1].id}
    {data.products[1].name}:
    ${data.products[1].price}
</p>

<p>
    {data.products[2].image}
    {data.products[2].id}
    {data.products[2].name}:
    ${data.products[2].price}
</p>