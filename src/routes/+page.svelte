<!-- src/routes/+page.svelte -->
<script>
	import { MOVIES } from '#lib/data/tiles.js';
	import { getSavedBoardStatus } from '#lib/bingo.svelte.js';

	const movieList = Object.values(MOVIES).map((movie) => ({
		...movie,
		status: getSavedBoardStatus(movie.id)
	}));
</script>

<svelte:head>
	<title>LOTR Day 2027 Bingo</title>
</svelte:head>

<main class="landing">
	<header>
		<p class="eyebrow">Middle-earth Marathon</p>
		<h1>LOTR Day 2027 Bingo</h1>
		<p class="tagline">Extended Editions • Select a film to open your card</p>
	</header>

	<div class="movie-cards">
		{#each movieList as movie (movie.id)}
			<a href="/{movie.id}" class="card">
				<div class="card-text">
					<h2>{movie.title}</h2>
					<span class="edition">{movie.subtitle}</span>
				</div>

				<div class="card-status">
					{#if movie.status.hasBingo}
						<span class="badge bingo">BINGO!</span>
					{:else if movie.status.exists}
						<span class="badge active">{movie.status.markedCount}/25 Marked</span>
					{:else}
						<span class="badge new">Open Card →</span>
					{/if}
				</div>
			</a>
		{/each}
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background-color: #1f1b16;
		color: #ede6d6;
		font-family: Georgia, 'Times New Roman', serif;
	}

	.landing {
		box-sizing: border-box;
		width: 100%;
		max-width: 560px;
		margin: 0 auto;
		padding: 2rem 1rem 3rem;
	}

	header {
		text-align: center;
		margin-bottom: 2rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid #463c2e;
	}

	.eyebrow {
		margin: 0 0 0.35rem;
		font-family: system-ui, -apple-system, sans-serif;
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.14em;
		color: #b5945b;
	}

	h1 {
		margin: 0 0 0.5rem;
		font-size: clamp(1.6rem, 6vw, 2.1rem);
		color: #f4ebd9;
		letter-spacing: 0.02em;
	}

	.tagline {
		margin: 0;
		font-family: system-ui, -apple-system, sans-serif;
		font-size: 0.9rem;
		color: #a89f8d;
	}

	.movie-cards {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.card {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		padding: 1.2rem 1.15rem;
		border: 2px solid #4b3f30;
		border-radius: 10px;
		background: #2b251e;
		text-decoration: none;
		color: inherit;
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
		transition: border-color 0.15s ease, transform 0.12s ease, background-color 0.15s ease;
	}

	.card:hover {
		border-color: #b5945b;
		background: #332c23;
		transform: translateY(-2px);
	}

	.card h2 {
		margin: 0 0 0.25rem;
		font-size: 1.12rem;
		color: #f4ebd9;
	}

	.edition {
		font-family: system-ui, -apple-system, sans-serif;
		font-size: 0.75rem;
		color: #a89f8d;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	.badge {
		display: inline-block;
		padding: 0.35rem 0.75rem;
		border-radius: 6px;
		font-family: system-ui, -apple-system, sans-serif;
		font-size: 0.78rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.badge.new {
		background: #3c342a;
		border: 1px solid #5c5040;
		color: #dfd5c0;
	}

	.badge.active {
		background: #5c4322;
		border: 1px solid #9c7538;
		color: #f7e6c4;
	}

	.badge.bingo {
		background: #3b5332;
		border: 1px solid #6b8e5a;
		color: #eef5ea;
	}
</style>
