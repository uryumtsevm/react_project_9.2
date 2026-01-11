import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import styles from "./App.module.css";
import { Controls } from "./components/Controls/Controls";
import { TodoItem } from "./components/TodoItem/TodoItem";

import {
	fetchTodos,
	requestAddTodo,
	requestUpdateTodo,
	requestDeleteTodo,
	toggleCompleted,
	setSearch,
	setIsSorted,
} from "./actions";

export const App = () => {
	const dispatch = useDispatch();
	const todos = useSelector((state) => state.todosState.items);
	const { search, isSorted } = useSelector((state) => state.optionsState);
	const { isCreating, isUpdating, isDeleting } = useSelector(
		(state) => state.appState,
	);

	useEffect(() => {
		dispatch(fetchTodos());
	}, [dispatch]);

	let visibleTodos = todos.filter((todo) =>
		todo.title.toLowerCase().includes(search.toLowerCase()),
	);

	if (isSorted) {
		visibleTodos = [...visibleTodos].sort((a, b) =>
			a.title.localeCompare(b.title, "ru"),
		);
	}

	return (
		<div className={styles.app}>
			<h1 className={styles.title}>Список дел</h1>

			<Controls
				setSearch={(value) => dispatch(setSearch(value))}
				isSorted={isSorted}
				setIsSorted={(value) => dispatch(setIsSorted(value))}
				onAddTodo={() => dispatch(requestAddTodo())}
				isCreating={isCreating}
			/>

			<div className={styles.todoList}>
				{visibleTodos.map((todo) => (
					<TodoItem
						key={todo.id}
						{...todo}
						onToggle={(id, completed) =>
							dispatch(toggleCompleted(id, completed))
						}
						onUpdate={(id, title) =>
							dispatch(requestUpdateTodo(id, title))
						}
						onDelete={(id) => dispatch(requestDeleteTodo(id))}
						isUpdating={isUpdating}
						isDeleting={isDeleting}
					/>
				))}
			</div>
		</div>
	);
};
