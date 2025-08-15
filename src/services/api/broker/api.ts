import { API_GET_BROKERS_DATA, API_GET_FASTLINK_DATA, API_UPDATE_BROKER_DATA } from '../../../utils/constants';
import api from '../api';

export const fetchFastLinkDataApi = () =>
  api.get(API_GET_FASTLINK_DATA);

export const updateBrokerDataApi = () =>
  api.get(API_UPDATE_BROKER_DATA);

export const fetchBrokersDataApi = () =>
  api.get(API_GET_BROKERS_DATA);