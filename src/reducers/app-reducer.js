const initialAppState = {
	isCreating: false,
	isUpdating: false,
	isDeleting: false,
};

export const appReducer = (state = initialAppState, action) => {
	switch (action.type) {
		case "SET_IS_CREATING":
			return { ...state, isCreating: action.payload };
		case "SET_IS_UPDATING":
			return { ...state, isUpdating: action.payload };
		case "SET_IS_DELETING":
			return { ...state, isDeleting: action.payload };
		default:
			return state;
	}
};
