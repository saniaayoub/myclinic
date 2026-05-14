import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';

export const getUsers = createAsyncThunk(
  'users/getUsers',
  async () => await fetch(''),
);
