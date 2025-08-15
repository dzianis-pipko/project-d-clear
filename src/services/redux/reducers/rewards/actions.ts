import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import { reducerName } from "./types";
import { CreateRewardRequest, Reward, RewardsResponse, createRewardApi, fetchRewardDetailsApi, fetchRewardsDataApi } from "../../../api/rewards";

export const fetchRewardsDataThunk = createAsyncThunk<
  RewardsResponse,
  void,
  { rejectValue: string }
>(
  `${reducerName}/fetchRewardsDataThunk`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchRewardsDataApi();
      return response.data;
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

export const fetchRewardDetailsDataThunk = createAsyncThunk<
  Reward,
  number,
  { rejectValue: string }
>(
  `${reducerName}/fetchRewardDetailsDataThunk`,
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetchRewardDetailsApi(id);
      return response.data;
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

export const createRewardThunk = createAsyncThunk<
  void,
  CreateRewardRequest,
  { rejectValue: string }
>(
  `${reducerName}/createRewardThunk`,
  async ({id, request}, { rejectWithValue }) => {
    try {
      if (request) {
        await createRewardApi({ id, request});
      } else {
        await createRewardApi({ id });
      }
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;
