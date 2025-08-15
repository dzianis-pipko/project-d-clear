import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import { ROLES, reducerName } from "./types";
import {
  RequestUserData,
  ResponseUserData,
  fetchUserDataApi,
  updateUserDataApi,
} from "../../../api/user";
import { updateToken } from "../auth/actions";
import { setStripeUrlAction } from "../tiers/actions";

export const setUserDataAction = createAction<ResponseUserData>(
  `${reducerName}/setUserDataAction`
);
export const setUserRoleAction = createAction<ROLES>(
  `${reducerName}/setUserRoleAction`
);

export const updatePointsDateThunk = createAsyncThunk<
  number,
  undefined,
  { rejectValue: string }
>(
  `${reducerName}/updatePointsDateThunk`,
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const response = await fetchUserDataApi();
      dispatch(updateToken());
      return response.data?.points;
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

export const fetchUserDataThunk = createAsyncThunk<
  ResponseUserData,
  undefined,
  { rejectValue: string }
>(`${reducerName}/fetchUser`, async (_, { rejectWithValue, dispatch }) => {
  try {
    const response = await fetchUserDataApi();
    dispatch(updateToken());
    dispatch(setStripeUrlAction(null));
    return response.data;
  } catch (e) {
    return rejectWithValue(e as string);
  }
});

export const updateUserDataThunk = createAsyncThunk<
  ResponseUserData,
  RequestUserData,
  { rejectValue: string }
>(
  `${reducerName}/updateUserDataThunk`,
  async (request, { rejectWithValue }) => {
    try {
      const response = await updateUserDataApi(request);
      return response.data;
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;
