import { useDispatch } from 'react-redux';
import { Field, Information } from '../components';
import { RESTART_GAME } from '../store/actions/restart-game';
import styles from './App.module.css';

export const App = () => {
	const dispatch = useDispatch();

	const handleStartAgain = () => {
		dispatch(RESTART_GAME);
	};

	return (
		<div className={styles.container}>
			<div className={styles.app}>
				<h1 className={styles.title}>Игра «Крестики-Нолики»</h1>
				<div className={styles.wrapper}>
					<Field />
					<Information />
					<button className={styles.buttonReset} onClick={handleStartAgain}>
						Начать заново
					</button>
				</div>
			</div>
		</div>
	);
};
