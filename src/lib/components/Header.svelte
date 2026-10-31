<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { contactPhone } from '#lib/contact.ts';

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

{#snippet wordmark()}
	<span class="brand-line">RAKENNUSTYÖ</span>
	<span class="brand-name">IMMONEN</span>
{/snippet}

<a class="skip-link" href="#main">Siirry sisältöön</a>
<div class="header-space">
	<header class="composition-width" class:compact>
		<div class="header-inner content-width">
			<a
				class="brand"
				bind:this={homeLink}
				href={resolve('/')}
				aria-label="Rakennustyö Immonen – etusivu"
			>
				{@render wordmark()}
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
			<a
				class="header-phone"
				href={`tel:${contactPhone.number}`}
				aria-label={`Soita Mikolle: ${contactPhone.display}`}
				aria-describedby="header-temporary-contact"
			>
				<svg
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
					><path
						d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"
					/></svg
				>
				{contactPhone.display}
			</a>
			<span id="header-temporary-contact" class="sr-only"
				>Väliaikainen puhelinnumero. Vaihdettava ennen julkaisua.</span
			>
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
			{@render wordmark()}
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
		background: var(--color-rti-dark);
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
		display: grid;
		align-content: center;
		min-height: 44px;
		flex-shrink: 0;
		font-family: var(--font-sans);
		white-space: nowrap;
	}
	.brand-line {
		color: var(--color-rti-surface-alt);
		font-size: 11px;
		line-height: 1.5;
		letter-spacing: 0.12em;
		font-weight: 500;
	}
	.brand-name {
		font-size: 21px;
		line-height: 1.2;
		letter-spacing: 0.04em;
		font-weight: 700;
	}
	.desktop-nav,
	.header-phone {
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
			display: grid;
			grid-template-columns: max-content 1fr max-content;
			gap: clamp(20px, 2vw, 40px);
			transition: height 180ms ease;
		}
		.brand-line {
			font-size: 13px;
		}
		.brand-name {
			font-size: 25px;
		}
		.header-phone {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			gap: 12px;
			min-height: 48px;
			padding: 10px 18px;
			border: 1px solid var(--color-rti-border-subtle);
			border-radius: 6px;
			font-size: 14px;
			font-weight: 600;
			letter-spacing: 0.04em;
			white-space: nowrap;
		}
		.header-phone svg {
			color: var(--color-rti-surface-alt);
			flex-shrink: 0;
		}
		.header-phone:hover {
			background: var(--color-rti-olive);
		}
		.header-phone:active {
			background: var(--color-rti-accent-active);
		}
		.compact .header-inner {
			height: 64px;
		}
		.menu-toggle {
			display: none;
		}
		.desktop-nav {
			display: flex;
			align-items: center;
			gap: clamp(16px, 1.8vw, 32px);
			justify-self: center;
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
		.header-inner {
			transition: none;
		}
	}
</style>
