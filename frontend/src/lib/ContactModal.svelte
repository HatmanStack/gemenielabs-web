<script lang="ts">
	let { open = $bindable(false) } = $props();

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let sending = $state(false);
	let sent = $state(false);
	let error = $state('');

	const API_URL = import.meta.env.VITE_CONTACT_API_URL || '';

	let dialog = $state<HTMLDivElement>();
	let opener: HTMLElement | null = null;

	// On open, move focus into the dialog; on close, hand it back to whatever opened it.
	$effect(() => {
		if (!open || !dialog) return;
		opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		(dialog.querySelector<HTMLElement>('input') ?? dialog).focus();
		return () => {
			opener?.focus();
			opener = null;
		};
	});

	// The form is replaced by the confirmation, which would otherwise drop focus to the page.
	$effect(() => {
		if (sent) dialog?.focus();
	});

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!name || !email || !message) return;

		sending = true;
		error = '';

		try {
			const res = await fetch(API_URL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, message }),
			});

			if (!res.ok) throw new Error('Failed to send');

			sent = true;
			name = '';
			email = '';
			message = '';
		} catch (_e) {
			error = 'Message not sent. Check your connection and try again.';
		} finally {
			sending = false;
		}
	}

	function close() {
		open = false;
		sent = false;
		error = '';
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!open || !dialog) return;
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key !== 'Tab') return;

		// Keep Tab inside the dialog.
		const items = [
			...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), input, textarea, a[href]'),
		];
		const first = items[0];
		const last = items[items.length - 1];
		const active = document.activeElement;
		if (!first) {
			e.preventDefault();
			dialog.focus();
		} else if (!dialog.contains(active)) {
			e.preventDefault();
			first.focus();
		} else if (e.shiftKey && (active === first || active === dialog)) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="overlay" onclick={close}>
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<div class="modal" bind:this={dialog} tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" onclick={(e) => e.stopPropagation()}>
			<button class="close-btn" type="button" aria-label="Close" onclick={close}>&times;</button>

			{#if sent}
				<div class="success">
					<h2 id="contact-modal-title">Message sent</h2>
					<p>Thanks. Expect a reply by email.</p>
					<button class="button" type="button" onclick={close}>Close</button>
				</div>
			{:else}
				<h2 id="contact-modal-title">Send a message</h2>
				<form onsubmit={handleSubmit}>
					<label>
						Name
						<input type="text" bind:value={name} required />
					</label>
					<label>
						Email
						<input type="email" bind:value={email} required />
					</label>
					<label>
						Message
						<textarea bind:value={message} rows="4" required></textarea>
					</label>
					{#if error}
						<p class="error" role="alert">{error}</p>
					{/if}
					<button class="button" type="submit" disabled={sending}>
						{sending ? 'Sending…' : 'Send message'}
					</button>
				</form>
			{/if}
		</div>
	</div>
{/if}

<style>
	.overlay {
		position: fixed;
		inset: 0;
		background: rgb(20 13 8 / 0.82);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 100;
		padding: 1rem;
	}

	.modal {
		position: relative;
		width: 100%;
		max-width: 27rem;
		padding: 2rem;
		background: var(--bark);
		border: 1px solid var(--rule);
		border-radius: 1rem;
		font-family: var(--display);
	}

	.modal:focus {
		outline: none;
	}

	.close-btn {
		position: absolute;
		top: 0.75rem;
		right: 0.9rem;
		padding: 0.25rem 0.5rem;
		background: none;
		border: none;
		color: var(--clay);
		font-size: 1.6rem;
		line-height: 1;
		cursor: pointer;
	}

	.close-btn:hover {
		color: var(--bone);
	}

	h2 {
		margin-bottom: 1.5rem;
		font-size: 1.5rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-size: var(--step--1);
		color: var(--clay);
	}

	input,
	textarea {
		padding: 0.7rem 0.8rem;
		background: var(--umber);
		border: 1px solid var(--rule);
		border-radius: 0.5rem;
		color: var(--bone);
		font: inherit;
		font-size: 1rem;
	}

	input:focus-visible,
	textarea:focus-visible {
		outline: 2px solid var(--orange);
		outline-offset: 1px;
	}

	textarea {
		resize: vertical;
		min-height: 7rem;
	}

	form .button {
		align-self: flex-start;
		margin-top: 0.5rem;
	}

	.error {
		color: #ffb199;
		font-size: var(--step--1);
	}

	.success p {
		margin-bottom: 1.5rem;
		font-family: var(--text);
		font-size: var(--step-0);
	}
</style>
