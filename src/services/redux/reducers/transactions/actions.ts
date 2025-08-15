import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import { reducerName } from "./types";
import {
  TransactionResponse,
  fetchTransactionsDataApi,
} from "../../../api/transactions";

export const fetchTransactionsDataThunk = createAsyncThunk<
  TransactionResponse,
  number,
  { rejectValue: string }
>(
  `${reducerName}/fetchTransactionsDataThunk`,
  async (page, { rejectWithValue }) => {
    try {
      const response = await fetchTransactionsDataApi(page);
      return response.data;
    } catch (e) {
      return rejectWithValue(e as string);
    }
  }
);

const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;
