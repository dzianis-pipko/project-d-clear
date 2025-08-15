import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { reducerName } from './types';
import { ResponseBrokerOranizations, fetchBrokersDataApi } from '../../../api/broker';

export const fetchBrokerOrganizationsDataThunk = createAsyncThunk<
    ResponseBrokerOranizations,
    undefined,
    { rejectValue: string }
>(`${reducerName}/fetchOrganizationDataThunk`, async (_, { rejectWithValue }) => {
    try {
        const response = await fetchBrokersDataApi();
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});


const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;