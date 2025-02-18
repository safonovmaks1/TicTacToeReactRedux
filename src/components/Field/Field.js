import { useDispatch, useSelector } from 'react-redux';
import {
	setCurrentPlayer,
	setField,
	setIsDraw,
	setIsGameEnded,
	setWinner,
} from '../../store/actions';
import {
	selectCurrentPlayer,
	selectField,
	selectIsGameEnded,
} from '../../store/selectors';
import { isWinner } from '../../utils/winner';
import styles from './Field.module.css';

export const Field = () => {
	const dispatch = useDispatch();

	const field = useSelector(selectField);
	const isGameEnded = useSelector(selectIsGameEnded);
	const currentPlayer = useSelector(selectCurrentPlayer);

	const hasEmptyField = field.some((el) => el === '');

	const handleSetCurrentPlayer = (item, index) => {
		if (item === '' && !isGameEnded) {
			const newField = field.map((el, i) => (index === i ? currentPlayer : el));
			dispatch(setField(newField));

			if (!hasEmptyField) {
				dispatch(setIsDraw(true));
			}

			if (isWinner(newField, currentPlayer)) {
				dispatch(setIsGameEnded(true));
				dispatch(setWinner(currentPlayer));
			} else {
				const newPlayer = currentPlayer === 'X' ? '0' : 'X';
				dispatch(setCurrentPlayer(newPlayer));
			}
		}
	};

	return (
		<div className={styles.box}>
			{field.map((item, i) => (
				<button
					key={i}
					onClick={() => handleSetCurrentPlayer(item, i)}
					className={`${styles.item} ${item === 'O' ? styles.zero : ''}`}
					disabled={isGameEnded}>
					{item}
				</button>
			))}
		</div>
	);
};
