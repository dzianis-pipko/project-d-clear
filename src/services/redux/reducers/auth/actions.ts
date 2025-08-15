import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { reducerName } from './types';
import type { RequestSignUp, RequestLogin, ResponseUserData } from '../../../api/user/types';
import { loginApi, logoutApi, signUpApi } from '../../../api/user/api';
import { parseCookie } from "../../../../utils/helpers";
import { setUserDataAction } from '../user/actions';
import { globalResetThunk } from '../globalAction';

export const setIsAuthAction = createAction<boolean>(`${reducerName}/setIsAuthAction`);

export const signUpThunk = createAsyncThunk<
  { csrftoken: string | null, sessionid: string | null },
  RequestSignUp,
  { rejectValue: AxiosError }
>(`${reducerName}/signUpThunk`, async (data, { rejectWithValue, dispatch }) => {
  try {
    const response = await signUpApi(data);
    if ([200, 201, 204].includes(response.status)) {
      const cookie = parseCookie(document.cookie);

      dispatch(setUserDataAction({ email: data.email } as ResponseUserData));
      
      return { csrftoken: cookie.csrftoken || null, sessionid: cookie.sessionid || null };
    }
    return { csrftoken: null, sessionid: null }
  } catch (e) {
    return rejectWithValue(e as AxiosError);
  }
});


export const logInThunk = createAsyncThunk<
  { csrftoken: string | null, sessionid: string | null },
  RequestLogin,
  { rejectValue: AxiosError }
>(`${reducerName}/logInThunk`, async (data, { rejectWithValue, dispatch }) => {
  try {
    const response = await loginApi(data);
    if ([200, 201, 204].includes(response.status)) {
      const cookie = parseCookie(document.cookie);

      dispatch(setUserDataAction({ email: data.email } as ResponseUserData));

      return { csrftoken: cookie.csrftoken || null, sessionid: cookie.sessionid || null };
    }
    return { csrftoken: null, sessionid: null }
  } catch (e) {
    return rejectWithValue(e as AxiosError);
  }
});

export const logoutThunk = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>(`${reducerName}/logoutThunk`, async (_, { rejectWithValue, dispatch }) => {
  try {
    await logoutApi();
    dispatch(globalResetThunk());
  } catch (e) {
    return rejectWithValue('Logout failed');
  }
});

export const updateToken = createAsyncThunk<
  { csrftoken: string | null, sessionid: string | null },
  void,
  any
>(`${reducerName}/updateToken`, async () => {
  const cookie = parseCookie(document.cookie);
  return { csrftoken: cookie.csrftoken, sessionid: cookie.sessionid }
});

const resetAction = createAction(`${reducerName}/reset`);

export default resetAction;

