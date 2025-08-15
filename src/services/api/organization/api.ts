import { API_CREATE_ORGANIZATION, API_ORGANIZATION } from '../../../utils/constants';
import api from '../api';
import { CreateOrganizationRequest, Organization } from './types';

export const fetchOrganizationApi = () =>
  api.get(API_ORGANIZATION);

export const updateOrganizationApi = (request: Organization | FormData) =>
  api.patch(API_ORGANIZATION, request, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const createOrganizationApi = (request: CreateOrganizationRequest) =>
  api.post(API_CREATE_ORGANIZATION, request);
