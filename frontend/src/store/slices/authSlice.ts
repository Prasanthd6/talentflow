import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User, Organization } from '@/types/auth.types';

export type UserRole = User['role'];

interface AuthState {
  user: User | null;
  organization: Organization | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
}

const initialState: AuthState = {
  user: null,
  organization: null,
  accessToken: localStorage.getItem('accessToken'),
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; accessToken: string; organization?: Organization | null }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.organization = action.payload.organization ?? null;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.isInitialized = true;
      localStorage.setItem('accessToken', action.payload.accessToken);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.organization = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.isInitialized = true;
      localStorage.removeItem('accessToken');
    },
  },
});

export const { setCredentials, setLoading, setInitialized, logout } = authSlice.actions;
export default authSlice.reducer;
