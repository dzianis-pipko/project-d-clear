import type { Organization } from "../../../api/organization/types";

export const reducerName = 'manageOrganization';

export type OrganizationState = {
    data: Organization;
    error?: string;
    loading: boolean;
}