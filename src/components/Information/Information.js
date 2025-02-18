import { useSelector } from 'react-redux';
import {
	selectCurrentPlayer,
	selectIsDraw,
	selectIsGameEnded,
	selectWinner,
} from '../../store/selectors';
import styles from './Information.module.css';

export const Information = () => {
	const isDraw = useSelector(selectIsDraw);
	const isGameEnded = useSelector(selectIsGameEnded);
	const winner = useSelector(selectWinner);
	const currentPlayer = useSelector(selectCurrentPlayer);

	let status = '';

	if (isDraw) {
		status = 'Ничья';
	} else if (isGameEnded) {
		status = `Победа: ${winner}`;
	} else {
		status = `Ходит: ${currentPlayer}`;
	}

	return <div className={styles.status}>{status}</div>;
};
