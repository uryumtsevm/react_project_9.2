import styles from "./TodoItem.module.css";
import { Button } from "../Button/Button";

export const TodoItem = ({
	id,
	title,
	completed,
	onToggle,
	onUpdate,
	onDelete,
	isUpdating,
	isDeleting,
}) => {
	return (
		<div className={styles.todo}>
			<input
				type="checkbox"
				className={styles.checkbox}
				checked={completed}
				onChange={() => onToggle(id, completed)}
			/>

			<span
				className={`${styles.text} ${completed ? styles.completed : ""}`}
			>
				{title}
			</span>

			<div className={styles.actions}>
				<Button
					disabled={isUpdating}
					onClick={() => onUpdate(id, title)}
				>
					Обновить
				</Button>
				<Button disabled={isDeleting} onClick={() => onDelete(id)}>
					Удалить
				</Button>
			</div>
		</div>
	);
};
