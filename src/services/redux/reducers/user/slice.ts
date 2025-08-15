import { createSlice } from "@reduxjs/toolkit";
import { reducerName as name, UserState } from "./types";
import {
  fetchUserDataThunk,
  updateUserDataThunk,
  setUserDataAction,
  setUserRoleAction,
  updatePointsDateThunk,
} from "./actions";
import resetAction from "./actions";

const initialState: UserState = {
  loading: false,
  data: {
    email: "",
    first_name: "",
    last_name: "",
    mobile_number: "",
    display_name: "",
    member_role: "voter",
    points: 1,
  },
  pointsDate: new Date(),
};

const slice = createSlice({
  name,
  initialState: {
    ...initialState,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(resetAction, () => {
      return {
        ...initialState,
      };
    });

    builder.addCase(setUserDataAction, (state, action) => {
      state.data = { ...state.data, ...action.payload };
    });

    builder.addCase(setUserRoleAction, (state, action) => {
      state.data.member_role = action.payload;
    });

    builder
      .addCase(updatePointsDateThunk.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(updatePointsDateThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.pointsDate =
          state.data.points !== action.payload ? new Date() : state.pointsDate;
      })
      .addCase(updatePointsDateThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(fetchUserDataThunk.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchUserDataThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUserDataThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(updateUserDataThunk.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(updateUserDataThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(updateUserDataThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const reducer = slice.reducer;
