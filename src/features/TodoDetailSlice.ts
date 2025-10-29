import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getTodo } from "../api/todoApi";
import type { Todo } from "./types/todo";
import type { AxiosError } from "axios";

interface TodoDetailState {
  todo: Todo | null;
  loading: boolean;
  error: string | null;
}

const initialState: TodoDetailState = {
  todo: null,
  loading: false,
  error: null,
};

export const fetchTodoById = createAsyncThunk(
  "todoDetail/fetchTodoById",
  async (id: string, { rejectWithValue }) => {
    try {
      const todo = await getTodo(id);
      return todo;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      return rejectWithValue(error.response?.data?.message || "Failed to fetch todo");
    }
  }
);

const todoDetailSlice = createSlice({
  name: "todoDetail",
  initialState,
  reducers: {
    clearTodo: (state) => {
      state.todo = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodoById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodoById.fulfilled, (state, action) => {
        state.loading = false;
        state.todo = action.payload ?? null;
      })
      .addCase(fetchTodoById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.todo = null;
      });
  },
});

export const { clearTodo } = todoDetailSlice.actions;
export default todoDetailSlice.reducer;
