import { API_GET_TRANSACTIONS } from '../../../utils/constants';
import api from '../api';

export const fetchTransactionsDataApi = (page: number) =>
  api.get(`${API_GET_TRANSACTIONS}?page=${page}`);
