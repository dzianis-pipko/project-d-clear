export const reducerName = 'auth';

export type AuthState = {
    isAuth: boolean;
    loading: boolean;
    error?: string | null;
    csrftoken: string | null;
    sessionid: string | null;
};