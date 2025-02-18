import { WIN_PATTERNS } from './const';

export const isWinner = (newFields, currentPlayer) => {
	for (let i = 0; i < WIN_PATTERNS.length; i++) {
		const [a, b, c] = WIN_PATTERNS[i];
		if (
			newFields[a] === currentPlayer &&
			newFields[b] === currentPlayer &&
			newFields[c] === currentPlayer
		) {
			return true;
		}
	}
	return false;
};
