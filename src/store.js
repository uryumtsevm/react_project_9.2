import { createStore, applyMiddleware, combineReducers, compose } from "redux";
import { thunk } from "redux-thunk";
import { todosReducer } from "./reducers/todos-reducer.js";
import { optionsReducer } from "./reducers/options-reducer.js";
import { appReducer } from "./reducers/app-reducer.js";

const reducer = combineReducers({
	todosState: todosReducer,
	optionsState: optionsReducer,
	appState: appReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
	reducer,
	composeEnhancers(applyMiddleware(thunk)),
);
