<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const isNotFound = $derived(page.status === 404);
	const heading = $derived(isNotFound ? 'Etsimääsi sivua ei löytynyt' : 'Sivua ei voitu avata');
</script>

<svelte:head>
	<title>{heading} – Rakennustyö Immonen</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="error-content">
	<div>
		<p class="error-status">{page.status}</p>
		<h1>{heading}</h1>
		<p class="error-description">
			{isNotFound
				? 'Tarkista osoite tai palaa etusivulle.'
				: 'Yritä myöhemmin uudelleen tai palaa etusivulle.'}
		</p>
		<a class="error-home" href={resolve('/')}>PALAA ETUSIVULLE</a>
	</div>
</main>
