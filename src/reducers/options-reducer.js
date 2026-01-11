const initialOptionsState = {
	search: "",
	isSorted: false,
};

export const optionsReducer = (state = initialOptionsState, action) => {
	switch (action.type) {
		case "SET_SEARCH":
			return { ...state, search: action.payload };
		case "SET_IS_SORTED":
			return { ...state, isSorted: action.payload };
		default:
			return state;
	}
};
