<script>
	import './layout.css';
	let { children } = $props();
</script>

<div class="navbar bg-base-100 shadow-sm">
  <div class="flex-1">
    <a href="/" class="btn btn-ghost text-xl">
	<img src="logo.png" class="h-15" alt="">
	</a>
  
  </div>
  <div class="flex-none">
  	<input type="text" placeholder="Search" class="input w-auto" />

    <ul class="menu menu-horizontal px-1">
      <li><a href="signin">Sign in</a></li>
      <li>
        <details>
          <summary>Pages</summary>
          <ul class="bg-base-100 rounded-t-none p-2">
		  <!--adding this nav until I get products-->
         <li><a href="/">Home</a></li>
            <li><a href="/browse">Products</a></li>
			<li><a href="/contact">Contact</a></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</div>
{@render children()}
