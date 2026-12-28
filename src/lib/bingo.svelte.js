// src/lib/bingo.svelte.js
import { MOVIES, TRILOGY_TILES, MOVIE_TILES } from './data/tiles.js';

const TRILOGY_QUOTA = 8; // At least 8 trilogy-spanning tiles per 24-tile board
const MOVIE_QUOTA = 16;  // Remaining 16 from the specific movie

const WIN_LINES = [
	// Rows (5)
	[ 0,  1,  2,  3,  4 ],
	[ 5,  6,  7,  8,  9 ],
	[ 10, 11, 12, 13, 14 ],
	[ 15, 16, 17, 18, 19 ],
	[ 20, 21, 22, 23, 24 ],

	// Columns (5)
	[ 0,  5, 10, 15, 20 ],
	[ 1,  6, 11, 16, 21 ],
	[ 2,  7, 12, 17, 22 ],
	[ 3,  8, 13, 18, 23 ],
	[ 4,  9, 14, 19, 24 ],

	// Diagonals (2)
	[ 0,  6, 12, 18, 24 ],
	[ 4,  8, 12, 16, 20 ]
];


function shuffle(array) {
	const copy = [...array];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

function generateBoard(movieId) {
	const movieMeta = MOVIES[movieId];
	const trilogyPick = shuffle(TRILOGY_TILES)
		.slice(0, TRILOGY_QUOTA)
		.map((text) => ({ text, source: 'trilogy' }));

	const moviePick = shuffle(MOVIE_TILES[movieId])
		.slice(0, MOVIE_QUOTA)
		.map((text) => ({ text, source: 'movie' }));

	const combined = shuffle([...trilogyPick, ...moviePick]);

	// Insert FREE SPACE at index 12 (center of 5x5)
	combined.splice(12, 0, {
		text: movieMeta.freeSpace,
		source: 'free'
	});

	return combined.map((tile, index) => ({
		id: index,
		text: tile.text,
		source: tile.source,
		marked: index === 12
	}));
}

export function createBingoGame(movieId) {
	const movieMeta = MOVIES[movieId];
	const savedRaw = localStorage.getItem(movieMeta.storageKey);
	let tiles = $state(savedRaw ? JSON.parse(savedRaw) : generateBoard(movieId));

	// Immediately persist if this was a brand-new board
	if (!savedRaw) {
		localStorage.setItem(movieMeta.storageKey, JSON.stringify(tiles));
	}

	let winningLines = $derived(
		WIN_LINES.filter((line) => line.every((idx) => tiles[idx]?.marked))
	);

	let winningTileIndices = $derived(
		new Set(winningLines.flat())
	);

	function save() {
		localStorage.setItem(movieMeta.storageKey, JSON.stringify(tiles));
	}

	function toggleTile(index) {
		if (index === 12) return; // Keep center Free Space locked
		tiles[index].marked = !tiles[index].marked;
		save();
	}

	// Keeps the exact same tiles, clears all marks except center
	function resetBoard() {
		tiles.forEach((tile, index) => {
			tile.marked = index === 12;
		});
		save();
	}

	// Generates a completely new randomized board
	function newBoard() {
		tiles = generateBoard(movieId);
		save();
	}

	return {
		meta: movieMeta,
		get tiles() { return tiles; },
		get hasBingo() { return winningLines.length > 0; },
		get bingoCount() { return winningLines.length; },
		get winningTileIndices() { return winningTileIndices; },
		toggleTile,
		resetBoard,
		newBoard
	};
}

// Helper for the Landing Page to inspect saved progress across all 3 movies
export function getSavedBoardStatus(movieId) {
	const movieMeta = MOVIES[movieId];
	const savedRaw = localStorage.getItem(movieMeta.storageKey);
	if (!savedRaw) return { exists: false, markedCount: 0, hasBingo: false };

	const tiles = JSON.parse(savedRaw);
	const markedCount = tiles.filter((t) => t.marked).length;
	const hasBingo = WIN_LINES.some((line) => line.every((idx) => tiles[idx]?.marked));

	return { exists: true, markedCount, hasBingo };
}
