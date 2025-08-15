import {configureStore} from '@reduxjs/toolkit';
import thunk from "redux-thunk";
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import {Persistor} from "redux-persist/es/types";
import {rootReducer} from './reducers';

const persistConfig = {
	key: 'root',
	storage,
	whitelist: ['auth', 'user', 'manageTeam', 'manageCompaings', 'manageOrganization', 'usersPools'],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
	reducer: persistedReducer,
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({
			serializableCheck: false,
		}).concat(
			thunk,
		),
	devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export const persistor: Persistor = persistStore(store);