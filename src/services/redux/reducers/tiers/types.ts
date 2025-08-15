import { TiersResponse } from "../../../api/tiers";

export const reducerName = 'tiers';

export type TiersState = {
    data: TiersResponse | [];
    stripeUrl: string | null;
    error?: string;
    loading: boolean;
}