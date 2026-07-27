import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userName: '',
  role: '',
};

export const userSlice = createSlice({
  name: 'USUARIO',
  initialState,
  reducers: {
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
    setRole: (state, action) => {
      state.role = action.payload;
    },
  },
});

export const { setUserName, setRole } = userSlice.actions;
export default userSlice.reducer;