import { createSlice } from '@reduxjs/toolkit';
import { IState } from './types';

const initialState: IState = {
  isLoading: false,
};

export const leaderboardSlice = createSlice({
  name: 'leaderboardSlice',
  initialState,
  reducers: {},
});

export default leaderboardSlice.reducer;
