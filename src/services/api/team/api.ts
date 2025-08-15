import { AddOrganizationTeamMemberRequest, RemoveOrganizationTeamMemberRequest } from '.';
import { API_ORGANIZATION_TEAM, API_ADD_ORGANIZATION_TEAM_MEMBER, API_REMOVE_ORGANIZATION_TEAM_MEMBER } from '../../../utils/constants';
import api from '../api';

export const fetchOrganizationTeamApi = () =>
  api.get(API_ORGANIZATION_TEAM);

export const addOrganizationTeamMemberApi = (request: AddOrganizationTeamMemberRequest) =>
  api.post(API_ADD_ORGANIZATION_TEAM_MEMBER, request);

export const removeOrganizationTeamMemberApi = (request: RemoveOrganizationTeamMemberRequest) =>
  api.post(API_REMOVE_ORGANIZATION_TEAM_MEMBER, request);
