<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';

	const items = ['ETUSIVU', 'PALVELUT', 'REFERENSSIT', 'MIKKO', 'YHTEYS'];
	let compact = $state(false);
	let menuOpen = $state(false);
	let menu: HTMLDialogElement;
	let menuButton: HTMLButtonElement;
	let closeButton: HTMLButtonElement;
	let homeLink: HTMLAnchorElement;

	function closeMenu(restoreFocus = true) {
		menu.close();
		if (restoreFocus) menuButton.focus({ preventScroll: true });
	}

	function openMenu() {
		menu.showModal();
		menuOpen = true;
		closeButton.focus({ preventScroll: true });
	}

	$effect(() => {
		if (!menuOpen) return;
		const previousOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';
		return () => {
			document.documentElement.style.overflow = previousOverflow;
		};
	});

	onMount(() => {
		const desktop = window.matchMedia('(min-width: 64rem)');
		const updateScroll = () => (compact = window.scrollY > 40);
		const updateViewport = () => {
			if (desktop.matches && menu.open) {
				closeMenu(false);
				homeLink.focus({ preventScroll: true });
			}
		};
		updateScroll();
		window.addEventListener('scroll', updateScroll, { passive: true });
		desktop.addEventListener('change', updateViewport);
		return () => {
			window.removeEventListener('scroll', updateScroll);
			desktop.removeEventListener('change', updateViewport);
		};
	});
</script>

<a class="skip-link" href="#main">Siirry sisältöön</a>
<div class="header-space">
	<header class:compact>
		<div class="header-inner content-width">
			<a
				class="brand"
				bind:this={homeLink}
				href={resolve('/')}
				aria-label="Rakennustyö Immonen – etusivu"
			>
				<img
					src="/brand/rakennustyo-immonen-logo.svg"
					alt="Rakennustyö Immonen"
					width="100"
					height="100"
				/>
			</a>
			<nav class="desktop-nav" aria-label="Päänavigaatio">
				{#each items as item, i (item)}
					<a
						href={i === 0 ? resolve('/') : '#'}
						aria-current={i === 0 ? 'page' : undefined}
						aria-disabled={i !== 0 ? 'true' : undefined}
						onclick={i !== 0 ? (event) => event.preventDefault() : undefined}>{item}</a
					>
				{/each}
			</nav>
			<button
				class="menu-toggle"
				bind:this={menuButton}
				aria-label="Avaa valikko"
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				onclick={openMenu}
			>
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					aria-hidden="true"><path d="M2 5h20M2 12h20M2 19h20" /></svg
				>
			</button>
		</div>
	</header>
</div>

<dialog
	id="mobile-menu"
	bind:this={menu}
	aria-label="Päänavigaatio"
	onclose={() => (menuOpen = false)}
>
	<div class="menu-header content-width">
		<a
			class="brand"
			href={resolve('/')}
			aria-label="Rakennustyö Immonen – etusivu"
			onclick={() => closeMenu()}
		>
			<img
				src="/brand/rakennustyo-immonen-logo.svg"
				alt="Rakennustyö Immonen"
				width="100"
				height="100"
			/>
		</a>
		<button
			class="menu-toggle"
			aria-label="Sulje valikko"
			bind:this={closeButton}
			onclick={() => closeMenu()}
		>
			<svg
				width="26"
				height="26"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				aria-hidden="true"><path d="m4 4 16 16M20 4 4 20" /></svg
			>
		</button>
	</div>
	<nav class="mobile-nav" aria-label="Mobiilin päänavigaatio">
		{#each items as item, i (item)}
			<a
				href={i === 0 ? resolve('/') : '#'}
				aria-current={i === 0 ? 'page' : undefined}
				aria-disabled={i !== 0 ? 'true' : undefined}
				onclick={(event) => {
					if (i !== 0) event.preventDefault();
					else closeMenu();
				}}>{item}</a
			>
		{/each}
	</nav>
</dialog>

<style>
	.header-space {
		height: 64px;
	}
	header {
		position: fixed;
		inset: 0 0 auto;
		z-index: 20;
		background: var(--color-rti-dark);
		color: var(--color-rti-text-inverse);
	}
	.header-inner,
	.menu-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 64px;
	}
	.brand {
		display: inline-flex;
		align-items: center;
	}
	.brand img {
		width: 54px;
		height: 54px;
		object-fit: contain;
		transition:
			width 180ms ease,
			height 180ms ease;
	}
	.desktop-nav {
		display: none;
	}
	.menu-toggle {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		color: inherit;
		cursor: pointer;
		border-radius: 2px;
	}
	.menu-toggle:hover {
		background: var(--color-rti-olive);
	}
	dialog {
		position: fixed;
		inset: 0;
		width: 100%;
		max-width: none;
		height: 100%;
		height: 100dvh;
		max-height: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: var(--color-rti-dark);
		color: var(--color-rti-text-inverse);
		overflow-y: auto;
	}
	dialog::backdrop {
		background: var(--color-rti-dark);
	}
	.menu-header {
		border-bottom: 1px solid color-mix(in srgb, var(--color-rti-border-subtle) 15%, transparent);
	}
	.mobile-nav {
		padding: 32px 24px 48px;
	}
	.mobile-nav a {
		position: relative;
		display: block;
		padding: 20px 0;
		font-size: 20px;
		line-height: 1.4;
		font-weight: 600;
		letter-spacing: 0.04em;
		border-bottom: 1px solid color-mix(in srgb, var(--color-rti-border-subtle) 12%, transparent);
	}
	a[aria-disabled='true'] {
		color: var(--color-rti-border-subtle);
		cursor: default;
	}
	a[aria-current='page']::after {
		content: '';
		position: absolute;
		width: 48px;
		height: 2px;
		bottom: 10px;
		left: 0;
		background: var(--color-rti-border-subtle);
	}
	@media (min-width: 40rem) {
		.header-space,
		.header-inner,
		.menu-header {
			height: 76px;
		}
		.brand img {
			width: 64px;
			height: 64px;
		}
		.mobile-nav {
			max-width: 560px;
			margin: auto;
			padding: clamp(48px, 14vh, 180px) 32px 64px;
		}
		.mobile-nav a {
			font-size: 28px;
			padding: 24px 0;
		}
	}
	@media (min-width: 64rem) {
		.header-space,
		.header-inner {
			height: 88px;
		}
		.header-inner {
			transition: height 180ms ease;
		}
		.brand img {
			width: 80px;
			height: 80px;
		}
		.compact .header-inner {
			height: 64px;
		}
		.compact .brand img {
			width: 56px;
			height: 56px;
		}
		.menu-toggle {
			display: none;
		}
		.desktop-nav {
			display: flex;
			align-items: center;
			gap: clamp(24px, 3vw, 48px);
		}
		.desktop-nav a {
			position: relative;
			padding: 16px 0;
			font-size: 14px;
			line-height: 1.5;
			letter-spacing: 0.1em;
			font-weight: 600;
		}
		.desktop-nav a[aria-current='page']::after {
			width: 100%;
			bottom: 7px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.header-inner,
		.brand img {
			transition: none;
		}
	}
</style>
