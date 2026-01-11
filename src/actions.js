import { getTodos, addTodo, updateTodo, deleteTodo } from "./api/api";

export const setIsCreating = (value) => ({
	type: "SET_IS_CREATING",
	payload: value,
});
export const setIsUpdating = (value) => ({
	type: "SET_IS_UPDATING",
	payload: value,
});
export const setIsDeleting = (value) => ({
	type: "SET_IS_DELETING",
	payload: value,
});

export const setSearch = (value) => ({ type: "SET_SEARCH", payload: value });
export const setIsSorted = (value) => ({
	type: "SET_IS_SORTED",
	payload: value,
});

export const fetchTodos = () => (dispatch) => {
	getTodos().then((data) => {
		dispatch({ type: "SET_TODOS", payload: data });
	});
};

export const requestAddTodo = () => (dispatch) => {
	dispatch(setIsCreating(true));
	addTodo()
		.then(() => dispatch(fetchTodos()))
		.finally(() => dispatch(setIsCreating(false)));
};

export const requestUpdateTodo = (id, oldTitle) => (dispatch) => {
	const newTitle = prompt("Введите новый текст задачи:", oldTitle);
	if (!newTitle) return;

	dispatch(setIsUpdating(true));
	updateTodo(id, { title: newTitle })
		.then(() => dispatch(fetchTodos()))
		.finally(() => dispatch(setIsUpdating(false)));
};

export const requestDeleteTodo = (id) => (dispatch) => {
	dispatch(setIsDeleting(true));
	deleteTodo(id)
		.then(() => dispatch(fetchTodos()))
		.finally(() => dispatch(setIsDeleting(false)));
};

export const toggleCompleted = (id, completed) => (dispatch) => {
	updateTodo(id, { completed: !completed }).then(() =>
		dispatch(fetchTodos()),
	);
};
