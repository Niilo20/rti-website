<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="/styles/error-page.css" />
</svelte:head>

<div class="error-page">
	<header class="error-header">
		<div class="error-header-inner">
			<a class="error-logo" href={resolve('/')} aria-label="Rakennustyö Immonen – etusivu">
				<img src="/brand/rakennustyo-immonen-logo-teksti.svg" alt="" />
			</a>
		</div>
	</header>

	{@render children()}

	<footer class="error-footer">&copy; Rakennustyö Immonen</footer>
</div>
