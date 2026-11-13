<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import type { Reference } from '#lib/utils/references.ts';

	let dialog: HTMLDialogElement;
	let closeButton: HTMLButtonElement | undefined = $state();
	let reference: Reference | null = $state(null);
	let imageIndex = $state(0);
	let origin: HTMLButtonElement | null = null;
	let previousBodyOverflow = '';
	let backdropPointerDown = false;

	onDestroy(() => {
		if (dialog?.open) document.body.style.overflow = previousBodyOverflow;
	});

	export async function openGallery(project: Reference, index: number, trigger: HTMLButtonElement) {
		if (dialog.open) return;
		reference = project;
		imageIndex = index;
		origin = trigger;
		await tick();
		previousBodyOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		dialog.showModal();
		closeButton?.focus();
	}

	function closeGallery() {
		dialog.close();
	}

	function handleClose() {
		document.body.style.overflow = previousBodyOverflow;
		const fallback = reference
			? document
					.getElementById(reference.id)
					?.querySelector<HTMLButtonElement>('button[aria-label^="Avaa kuva"]')
			: null;
		reference = null;
		if (origin?.isConnected) origin.focus();
		else fallback?.focus();
		origin = null;
	}

	function handleBackdropClick(event: MouseEvent) {
		if (backdropPointerDown && event.target === dialog) closeGallery();
		backdropPointerDown = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!reference) return;
		if (event.key === 'ArrowLeft' && imageIndex > 0) {
			event.preventDefault();
			imageIndex -= 1;
		} else if (event.key === 'ArrowRight' && imageIndex < reference.images.length - 1) {
			event.preventDefault();
			imageIndex += 1;
		}
	}
</script>

<dialog
	bind:this={dialog}
	onclose={handleClose}
	onkeydown={handleKeydown}
	onpointerdown={(event) => (backdropPointerDown = event.target === dialog)}
	onclick={handleBackdropClick}
	aria-label={reference ? `${reference.title}, kuvagalleria` : 'Kuvagalleria'}
	class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-3 text-rti-text-inverse backdrop:bg-rti-dark/75 sm:p-6"
>
	{#if reference}
		<div class="flex min-h-full items-center justify-center">
			<div
				class="flex w-full max-w-6xl flex-col gap-4 rounded-lg bg-rti-dark p-3 shadow-2xl sm:p-5"
			>
				<div class="flex items-center justify-between gap-4">
					<p class="min-w-0 truncate text-sm sm:text-base">{reference.title}</p>
					<button
						bind:this={closeButton}
						type="button"
						onclick={closeGallery}
						aria-label="Sulje kuvagalleria"
						class="min-h-11 shrink-0 rounded-md border border-rti-text-inverse/60 px-4 py-2 font-semibold hover:bg-rti-text-inverse/15"
					>
						Sulje ×
					</button>
				</div>
				<figure class="flex min-h-0 flex-col items-center gap-3">
					<img
						src={reference.images[imageIndex].full}
						alt={reference.images[imageIndex].alt}
						class="block max-h-[calc(100dvh-15rem)] max-w-full object-contain"
					/>
					<figcaption class="text-center text-sm leading-relaxed" aria-live="polite">
						{imageIndex + 1} / {reference.images.length} · {reference.images[imageIndex].alt}
					</figcaption>
				</figure>
				<div class="flex justify-between gap-4">
					<button
						type="button"
						onclick={() => (imageIndex -= 1)}
						disabled={imageIndex === 0}
						aria-label="Edellinen kuva"
						class="min-h-11 min-w-11 rounded-md border border-rti-text-inverse/60 px-4 py-2 font-semibold hover:bg-rti-text-inverse/15 disabled:cursor-not-allowed disabled:opacity-40"
					>
						← Edellinen
					</button>
					<button
						type="button"
						onclick={() => (imageIndex += 1)}
						disabled={imageIndex === reference.images.length - 1}
						aria-label="Seuraava kuva"
						class="min-h-11 min-w-11 rounded-md border border-rti-text-inverse/60 px-4 py-2 font-semibold hover:bg-rti-text-inverse/15 disabled:cursor-not-allowed disabled:opacity-40"
					>
						Seuraava →
					</button>
				</div>
			</div>
		</div>
	{/if}
</dialog>
