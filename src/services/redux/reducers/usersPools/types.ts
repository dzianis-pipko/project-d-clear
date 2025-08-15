import { BrokerOrnization } from "../../../api/broker";
import { IForm } from "../../../api/compaings";

export const reducerName = 'usersPools';

export type UsersPoolsState = {
    forms: IForm[];
    votedForms: IForm[];
    organizationData: BrokerOrnization,
    selectedPoolsData: IForm,
    error?: string;
    loading: boolean;
    controlNumber: string;
}