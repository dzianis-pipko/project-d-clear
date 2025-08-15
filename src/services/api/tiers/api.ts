import { API_GET_TIERS, API_CHOOSE_TIER } from "../../../utils/constants";
import api from "../api";

export const fetchTiersDataApi = () => api.get(API_GET_TIERS);
export const chooseTierApi = (request: {id: number}) => api.post(API_CHOOSE_TIER, request);
