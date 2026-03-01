import { createAsyncThunk } from '@reduxjs/toolkit'
import { RootState, AppDispatch } from '#/store/index'

export const createAppAsyncThunk = createAsyncThunk.withTypes<{ state: RootState; dispatch: AppDispatch }>()
