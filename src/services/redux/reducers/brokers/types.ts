import { ResponseBrokerOranizations } from "../../../api/broker";

export const reducerName = 'brokers';

export type BrokersState = {
    data: ResponseBrokerOranizations;
    error?: string;
    loading: boolean;
}