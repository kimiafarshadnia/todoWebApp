import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createTodo,
  getTodos,
  deleteTodo as apiDeleteTodo,
  updateTodo as apiUpdateTodo,
} from "../api/todoApi";
import type {
  Todo,
  TodoState,
  PageParams,
  FetchTodosResponse,
  TodoFormData,
} from "./types/todo";
import { saveTodosToLocalStorage } from "../hooks";

const todosFromStorage = localStorage.getItem("todos");

const initialState: TodoState = {
  todos: todosFromStorage ? JSON.parse(todosFromStorage) : [],
  // meta: {
  //   total: 0,
  //   page: 1,
  //   limit: 10,
  //   totalPages: 1,
  //   hasNextPage: false,
  //   hasPrevPage: false,
  // },
};

export const fetchTodos = createAsyncThunk<FetchTodosResponse, PageParams>(
  "todos/fetchTodos",
  async () => {
    // const query: PageParams = {};
    // if (params?.title) query.title = params.title;
    // if (params?.description) query.description = params.description;
    // if (params?.is_completed !== undefined)
    //   query.is_completed = params.is_completed;
    // if (params?.page) query.page = params.page;
    // if (params?.limit) query.limit = params.limit;
    // if (params?.sort) query.sort = params.sort;
    // if (params?.order) query.order = params.order;
    // if (params?.start_date) query.start_date = params.start_date;
    // if (params?.end_date) query.end_date = params.end_date;

    const response = await getTodos();
    return response as FetchTodosResponse;
  }
);


export const deleteTodo = createAsyncThunk<string, string>(
  "todos/deleteTodo",
  async (id) => {
    await apiDeleteTodo(id);
    return id;
  }
);

export const updateTodo = createAsyncThunk<
  Todo,
  { id: string; payload: Partial<Todo> }
>("todos/updateTodo", async ({ id, payload }) => {
  const updated = await apiUpdateTodo(id, payload);
  return updated;
});


export const addTodoAsync = createAsyncThunk<Todo, TodoFormData>(
  "todos/addTodoAsync",
  async (data) => {
    const newTodo = await createTodo(data);
    return newTodo;
  }
);

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(fetchTodos.fulfilled, (state, action) => {
      state.todos = action.payload.data;
      // state.meta = action.payload.meta;
      saveTodosToLocalStorage(state.todos);
    })
    .addCase(deleteTodo.fulfilled, (state, action) => {
      state.todos = state.todos.filter((todo) => todo._id !== action.payload);
      saveTodosToLocalStorage(state.todos);
    })
    .addCase(updateTodo.fulfilled, (state, action) => {
      state.todos = state.todos.map((t) =>
        t._id === action.payload._id ? action.payload : t
      );
      saveTodosToLocalStorage(state.todos);
    })
    .addCase(addTodoAsync.fulfilled, (state, action) => {
      state.todos.push(action.payload);
      saveTodosToLocalStorage(state.todos);
    });
  },
});

export default todoSlice.reducer;
