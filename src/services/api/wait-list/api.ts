import { API_WAIT_LIST } from '../../../utils/constants';
import api from '../api';
import { RequestWaitList } from './types';

export const waitListApi = (request: RequestWaitList) =>
  api.post(API_WAIT_LIST, request);
