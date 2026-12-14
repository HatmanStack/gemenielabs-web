<script lang="ts">
	import { company, projects, links } from '$lib/data';
	import mark from '$lib/assets/favicon.svg';
	import ContactModal from '$lib/ContactModal.svelte';

	let contactOpen = $state(false);
</script>

<header class="masthead">
	<a class="brand" href="/" aria-label="{company.name} home">
		<img src={mark} alt="" width="30" height="30" />
		<span>{company.name}</span>
	</a>
	<nav aria-label="Elsewhere">
		<a href={company.portfolioUrl}>Portfolio</a>
		<a class="optional" href={links[0].url}>GitHub</a>
		<button class="button" type="button" onclick={() => (contactOpen = true)}>Send a message</button>
	</nav>
</header>

<main class="wrap">
	<section class="hero">
		<h1>{company.headline}</h1>
		{#each company.about as paragraph}
			<p class="lede">{paragraph}</p>
		{/each}
		<p class="hero-actions">
			<a class="button big" href="#products">See the products</a>
			<button class="button big quiet" type="button" onclick={() => (contactOpen = true)}>Send a message</button>
		</p>
	</section>

	<section id="products" aria-labelledby="products-title">
		<h2 id="products-title" class="sr-only">Products</h2>
		<ul class="bento">
			{#each projects as project}
				<li class="card">
					<div class="card-top">
						<img class="emblem" src={project.image} alt="" width="112" height="112" loading="lazy" />
						<div>
							<h3>{project.name}</h3>
							<p class="kind">{project.kind}</p>
						</div>
					</div>
					<p class="description">{project.description}</p>
					{#if project.note}
						<p class="note">{project.note}</p>
					{/if}
					<p class="card-links">
						{#each project.links as link, i}
							<a class={i === 0 ? 'button outline' : undefined} href={link.url} target="_blank" rel="noopener">{link.label}</a>
						{/each}
					</p>
				</li>
			{/each}
		</ul>
		<p class="more">
			Further work, including mobile apps, is in <a href={company.portfolioUrl}>the portfolio</a>.
		</p>
	</section>

	<section class="contact" aria-labelledby="contact-title">
		<div>
			<h2 id="contact-title">Contact</h2>
			<p>For project inquiries, hiring, or questions about a product, send a message.</p>
		</div>
		<button class="button big" type="button" onclick={() => (contactOpen = true)}>Send a message</button>
	</section>

	<ul class="elsewhere">
		{#each links as link}
			<li><a href={link.url} target="_blank" rel="noopener">{link.name}</a></li>
		{/each}
	</ul>
</main>

<footer class="wrap">
	<p>&copy; {new Date().getFullYear()} {company.name}</p>
	<a href="https://privacy.hatstack.fun" target="_blank" rel="noopener">Privacy</a>
</footer>

<ContactModal bind:open={contactOpen} />
