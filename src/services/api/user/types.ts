import { ROLES } from "../../redux/reducers/user/types";

export interface RequestSignUp {
  email: string;
  password1: string;
  password2: string;
  first_name?: string;
  last_name?: string;
  mobile_number?: string;
  invite_code: string;
}

export interface RequestLogin {
  email: string;
  password: string;
}

export interface RequestUserData {
  first_name: string | null;
  last_name: string | null;
  mobile_number: string | null;
  display_name: string | null;
  email: string | null;
}

export interface ResponseUserData {
  first_name: string | null;
  last_name: string | null;
  mobile_number: string | null;
  display_name: string | null;
  email: string | null;
  member_role: ROLES | null;
  points: number | null;
}
