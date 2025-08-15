import { createAsyncThunk } from "@reduxjs/toolkit";
import resetAuthAction from "../reducers/auth/actions";
import resetManageCompaingsAction from "../reducers/manageCompaings/actions";
import resetOrganization from "../reducers/manageOrganization/actions";
import resetManageTeamAction from "../reducers/manageTeam/actions";
import resetRewardsAction from "../reducers/rewards/actions";
import resetTiersAction from "../reducers/tiers/actions";
import resetTransactionsAction from "../reducers/transactions/actions";
import resetUserAction from "../reducers/user/actions";
import resetUsersPoollsAction from "../reducers/usersPools/actions";
import { clearCookie } from "../../../utils/helpers";

export const globalResetThunk = createAsyncThunk<
    void,
    void,
    any
>(`global/globalResetThunk`, async (_, { dispatch }) => {
    clearCookie()
    dispatch(resetAuthAction());
    dispatch(resetManageCompaingsAction());
    dispatch(resetOrganization());
    dispatch(resetManageTeamAction());
    dispatch(resetRewardsAction());
    dispatch(resetTiersAction());
    dispatch(resetTransactionsAction());
    dispatch(resetUserAction());
    dispatch(resetUsersPoollsAction());
});