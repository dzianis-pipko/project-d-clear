import type { CreateRewardRequest } from ".";
import { API_CREATE_REWARD, API_GET_REWARDS, API_GET_REWARD_DETAILS } from "../../../utils/constants";
import api from "../api";

export const fetchRewardsDataApi = () => api.get(API_GET_REWARDS);
export const fetchRewardDetailsApi = (id: number) => api.get(API_GET_REWARD_DETAILS(id));
export const createRewardApi = (data: CreateRewardRequest) => api.post(API_CREATE_REWARD(data.id), data.request);
