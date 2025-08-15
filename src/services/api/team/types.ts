type UserRole = 'owner' | 'contributor' | string;

export enum Roles {
  owner = 'owner',
  contributor = 'contributor'
}
export interface TeamUserData {
  email: string;
  first_name?: string;
  last_name?: string;
  mobile_number: string;
  display_name: string;
}

export type UserOrganization = {
    id: number;
    user: TeamUserData;
    organization: number;
    title: string;
    role: UserRole;
}

export type TeamOrganizationResponse = UserOrganization[];


export type AddOrganizationTeamMemberRequest = {
  email: string;
  display_name: string;
  title: string;
  mobile_number: string;
}

export type RemoveOrganizationTeamMemberRequest = {
  email: string;
}