import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { reducerName } from './types';
import { fetchOrganizationApi, updateOrganizationApi, Organization } from '../../../api/organization';

export const fetchOrganizationDataThunk = createAsyncThunk<
    Organization,
    undefined,
    { rejectValue: string }
>(`${reducerName}/fetchOrganizationDataThunk`, async (_, { rejectWithValue }) => {
    try {
        const response = await fetchOrganizationApi();
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const updateOrganizationDataThunk = createAsyncThunk<
    Organization,
    Organization,
    { rejectValue: string }
>(`${reducerName}/updateOrganizationDataThunk`, async (request, { rejectWithValue }) => {
    try {
        const formData = new FormData();

        for (const key in request) {
          if (Object.prototype.hasOwnProperty.call(request, key)) {
            formData.append(key, request[key]);
          }
        }

        const response = await updateOrganizationApi(formData);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});


const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;