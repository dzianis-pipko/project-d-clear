import { IForm } from "../../../api/compaings";

export const reducerName = 'manageCompaings';

export type ManageTeamState = {
    forms: IForm[];
    selectedForm: IForm;
    error?: string;
    loading: boolean;
}