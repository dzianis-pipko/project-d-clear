import { IForm } from '.';
import { API_ADD_COMPAINGS, API_COMPAINGS, API_GET_USERS_POOLS, API_GET_USERS_VOTED_POOLS, API_REMOVE_COMPAINGS, API_SEND_USERS_POOL_RESPONSE, API_UPDATE_COMPAINGS } from '../../../utils/constants';

import api from '../api';

export const fetchCompaingsApi = () =>
  api.get(API_COMPAINGS);

export const createCompaingsApi = (request: IForm | FormData) =>
  api.post(API_ADD_COMPAINGS, request, {
    headers: {
      "Content-Type": "multipart/form-data",
    }
  });

export const updateCompaingsApi = (id: string, request: IForm | FormData) =>
  api.put(`${API_UPDATE_COMPAINGS}${id}/`, request, {
    headers: {
      "Content-Type": "multipart/form-data",
    }
  });

export const fetchCompaingDetailsApi = (id: string) =>
  api.get(`${API_COMPAINGS}${id}/`);

export const removeCompaingsApi = (id: string) =>
  api.delete(`${API_REMOVE_COMPAINGS}${id}/`);

export const fetchUsersCompaignsPoolsApi = (symbol_id: string) =>
  api.get(`${API_GET_USERS_POOLS}${symbol_id}/`);

export const fetchUsersCompaignsVotedPoolsApi = (symbol_id: string) =>
  api.get(API_GET_USERS_VOTED_POOLS(symbol_id));

export const fetchUsersPoolsDetailDataApi = (pool_id: string) =>
  api.get(`${API_GET_USERS_POOLS}${pool_id}/`);

export const sendUsersPoolResponseApi = (poll_id: string, request: { [key: string]: string }) =>
  api.post(`${API_SEND_USERS_POOL_RESPONSE}${poll_id}/response/`, { responses: request });