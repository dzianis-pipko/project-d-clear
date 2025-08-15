import { TeamOrganizationResponse } from "../../../api/team";

export const reducerName = 'manageTeam';

export type ManageTeamState = {
    data: TeamOrganizationResponse | [];
    error?: string;
    loading: boolean;
}