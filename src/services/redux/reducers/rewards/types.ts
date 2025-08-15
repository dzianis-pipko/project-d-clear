import { Reward, RewardsResponse } from "../../../api/rewards";

export const reducerName = 'rewards';

export type UsersRewardsState = {
    data: RewardsResponse;
    detailsData: Reward;
    error?: string;
    loading: boolean;
}