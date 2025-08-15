import { createSlice } from '@reduxjs/toolkit';
import { reducerName as name, AuthState } from './types';
import { signUpThunk, logInThunk, updateToken, setIsAuthAction } from './actions';
import resetAction from './actions';

const initialState: AuthState = {
    isAuth: false,
    loading: false,
    csrftoken: null,
    sessionid: null,
};

const slice = createSlice({
    name,
    initialState: {
        ...initialState,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(resetAction, () => {
                return {
                    ...initialState,
                };
            });

        builder
            .addCase(setIsAuthAction, (state, action) => {
                state.isAuth = action.payload;
            });

        builder
            .addCase(updateToken.fulfilled, (state, action) => {
                state.csrftoken = action.payload.csrftoken && action.payload.csrftoken;
                state.sessionid = action.payload.sessionid && action.payload.sessionid;
                if (state.sessionid) {
                    state.isAuth = true;
                }
            });

        builder
            .addCase(signUpThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signUpThunk.fulfilled, (state, { payload }) => {
                state.loading = false;
                const { csrftoken, sessionid } = payload;
                if (sessionid) {
                    state.isAuth = true;
                }
                state.csrftoken = csrftoken;
                state.sessionid = sessionid;
            })
            .addCase(signUpThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string;
            });


        builder
            .addCase(logInThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(logInThunk.fulfilled, (state, { payload }) => {
                state.loading = false;
                const { csrftoken, sessionid } = payload;
                if (csrftoken || sessionid) {
                    state.isAuth = true;
                }
                state.csrftoken = csrftoken;
                state.sessionid = sessionid;
            })
            .addCase(logInThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string;
            });

    },
});

export const reducer = slice.reducer;