import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import { reducerName } from "./types";
import { TiersResponse, chooseTierApi, fetchTiersDataApi } from "../../../api/tiers";

export const setStripeUrlAction = createAction<string | null>(`${reducerName}/setStripeUrlAction`);

export const fetchTiersDataThunk = createAsyncThunk<
  TiersResponse,
  void,
  { rejectValue: string }
>(
  `${reducerName}/fetchTiersDataThunk`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchTiersDataApi();
      return response.data;
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

export const chooseTierDataThunk = createAsyncThunk<
  void,
  {id: number},
  { rejectValue: string }
>(
  `${reducerName}/chooseTierDataThunk`,
  async (request, { rejectWithValue, dispatch }) => {
    try {
      const response = await chooseTierApi(request);
      dispatch(setStripeUrlAction(response.data.url));
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;
