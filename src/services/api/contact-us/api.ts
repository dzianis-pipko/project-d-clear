import { API_CONTACT_US } from '../../../utils/constants';
import api from '../api';
import { RequestContactUs } from './types';

export const contactUsApi = (request: RequestContactUs) =>
  api.post(API_CONTACT_US, request);
