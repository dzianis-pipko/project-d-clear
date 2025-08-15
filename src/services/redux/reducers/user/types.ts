import { ResponseUserData } from "../../../api/user";

export const reducerName = "user";

export type ROLES = "contributor" | "owner" | "voter";

export type UserState = {
  data: ResponseUserData;
  error?: string;
  loading: boolean;
  pointsDate: Date;
};
