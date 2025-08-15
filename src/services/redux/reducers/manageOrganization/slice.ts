import { createSlice } from '@reduxjs/toolkit';
import { reducerName as name, OrganizationState } from './types';
import resetAction, { fetchOrganizationDataThunk} from './actions';

const initialState: OrganizationState = {
    loading: false,
    data: {
        company_name: '',
        address: '',
        phone_number: '',
        contact_person: '',
        email: '',
        logo: null,
    },
};

const slice = createSlice({
    name,
    initialState: {
        ...initialState,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(resetAction, () => {
                return {
                    ...initialState,
                };
            });

        builder
            .addCase(fetchOrganizationDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchOrganizationDataThunk.fulfilled, (state, action) => {
                state.data = action.payload;
                state.loading = false;
            })
            .addCase(fetchOrganizationDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });

    },
});

export const reducer = slice.reducer;
