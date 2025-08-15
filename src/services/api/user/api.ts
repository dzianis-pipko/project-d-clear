import { RequestLogin, RequestSignUp, RequestUserData } from '.';
import { API_LOGIN, API_LOG_OUT, API_MY, API_SIGN_UP, API_USER_UPDATE } from '../../../utils/constants';
import api from '../api';

export const loginApi = (request: RequestLogin) =>
  api.post(API_LOGIN, request);

export const signUpApi = (request: RequestSignUp) =>
  api.post(API_SIGN_UP, request);

export const logoutApi = () =>
  api.post(API_LOG_OUT);

export const fetchUserDataApi = () =>
  api.get(API_MY);

export const updateUserDataApi = (request: RequestUserData) =>
  api.put(API_USER_UPDATE, request);
