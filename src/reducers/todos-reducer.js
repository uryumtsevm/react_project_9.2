const initialTodosState = {
	items: [],
};

export const todosReducer = (state = initialTodosState, action) => {
	switch (action.type) {
		case "SET_TODOS":
			return { ...state, items: action.payload };
		default:
			return state;
	}
};
