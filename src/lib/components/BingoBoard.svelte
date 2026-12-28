<!-- src/lib/components/BingoBoard.svelte -->
<script>
	import { createBingoGame } from '#lib/bingo.svelte.js';

	let { movieId } = $props();
	const game = $derived(createBingoGame(movieId));

	function handleReset() {
		if (confirm('Clear all marked tiles on this card? (Keeps your current prompts)')) {
			game.resetBoard();
		}
	}

	function handleNewBoard() {
		if (confirm('Generate a brand-new randomized board?')) {
			game.newBoard();
		}
	}
</script>

<svelte:head>
	<title>{game.meta.title} • LOTR Day 2027 Bingo</title>
</svelte:head>

<main class="container">
	<header>
		<a href="/" class="back-link">← LOTR Day 2027 Bingo</a>
		<h1>{game.meta.title}</h1>
		<p class="subtitle">{game.meta.subtitle}</p>

		{#if game.hasBingo}
			<div class="bingo-banner" role="status">
				💍 BINGO! ({game.bingoCount} {game.bingoCount === 1 ? 'Line' : 'Lines'}) 💍
			</div>
		{/if}
	</header>

	<div class="board" role="grid" aria-label="{game.meta.title} Bingo Board">
		{#each game.tiles as tile, i (tile.id)}
			<button
				type="button"
				class={[
					'tile',
					tile.marked && 'marked',
					tile.source === 'free' && 'free',
					game.winningTileIndices.has(i) && 'winner'
				]}
				onclick={() => game.toggleTile(i)}
				aria-pressed={tile.marked}
			>
				<span class="tile-text">{tile.text}</span>
			</button>
		{/each}
	</div>

	<footer class="controls">
		<button type="button" class="btn secondary" onclick={handleReset}>
			Reset Board
		</button>
		<button type="button" class="btn primary" onclick={handleNewBoard}>
			New Board
		</button>
	</footer>
</main>

<style>
	.container {
		box-sizing: border-box;
		width: 100%;
		max-width: 560px;
		margin: 0 auto;
		padding: 1rem 0.65rem 2.5rem;
		font-family: system-ui, -apple-system, sans-serif;
		text-align: center;
		color: #ede6d6;
	}

	header {
		margin-bottom: 1.1rem;
	}

	.back-link {
		display: inline-block;
		margin-bottom: 0.45rem;
		color: #c5a263;
		text-decoration: none;
		font-weight: 600;
		font-size: 0.85rem;
		letter-spacing: 0.03em;
	}

	.back-link:hover {
		text-decoration: underline;
		color: #e2c285;
	}

	h1 {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-size: clamp(1.3rem, 5.2vw, 1.65rem);
		line-height: 1.2;
		color: #f4ebd9;
	}

	.subtitle {
		margin: 0.25rem 0 0;
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: #a89f8d;
	}

	.bingo-banner {
		margin-top: 0.9rem;
		padding: 0.7rem 1rem;
		background: linear-gradient(135deg, #6e4e1e, #9c722c);
		border: 1px solid #d4af6a;
		color: #fdf8ec;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 700;
		font-size: 1.15rem;
		border-radius: 8px;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
	}

	/* minmax(0, 1fr) prevents long words from blowing out the grid on 400px screens */
	.board {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 5px;
		width: 100%;
		margin: 1rem 0 0;
	}

	.tile {
		box-sizing: border-box;
		min-width: 0;
		width: 100%;
		aspect-ratio: 1;
		padding: 3px;
		font-size: clamp(0.54rem, 2.4vw, 0.8rem);
		font-weight: 600;
		line-height: 1.12;
		border: 1.5px solid #594c3b;
		border-radius: 7px;
		background: #dfd5c0; /* Aged parchment */
		color: #231d16;
		cursor: pointer;
		touch-action: manipulation;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		transition: transform 0.08s ease, background-color 0.15s ease, border-color 0.15s ease;
	}

	.tile-text {
		display: -webkit-box;
        line-clamp: 5;
		-webkit-line-clamp: 5;
		-webkit-box-orient: vertical;
		overflow: hidden;
		overflow-wrap: anywhere;
		word-break: break-word;
		hyphens: auto;
	}

	.tile:active {
		transform: scale(0.95);
	}

	/* Marked square: dark bark / charred leather */
	.tile.marked {
		background: #3b3126;
		color: #e6c88a;
		border-color: #9c7a40;
	}

	/* Center Free Space: deep bronze / Shire earth */
	.tile.free {
		background: #6b4c23;
		color: #fbf3e1;
		border-color: #b5945b;
		font-weight: 800;
	}

	/* Winning Bingo line: Shire forest / moss green */
	.tile.winner {
		background: #36522e;
		border-color: #82a871;
		color: #f4faef;
		box-shadow: inset 0 0 0 1px rgba(182, 214, 165, 0.35);
	}

	/* Generous separation below the board */
	.controls {
		display: flex;
		justify-content: center;
		gap: 0.9rem;
		margin-top: 1.75rem;
		padding-top: 1.25rem;
		border-top: 1px solid #3c3429;
	}

	.btn {
		padding: 0.7rem 1.25rem;
		border-radius: 8px;
		font-weight: 700;
		font-size: 0.9rem;
		cursor: pointer;
		letter-spacing: 0.02em;
		transition: background-color 0.15s ease, border-color 0.15s ease;
	}

	.btn.secondary {
		background: #2b251e;
		border: 1.5px solid #695a46;
		color: #dfd5c0;
	}

	.btn.secondary:hover {
		border-color: #a69173;
		background: #362f26;
	}

	.btn.primary {
		background: #6b4c23;
		border: 1.5px solid #9c7538;
		color: #fbf3e1;
	}

	.btn.primary:hover {
		background: #7d592a;
	}
</style>
