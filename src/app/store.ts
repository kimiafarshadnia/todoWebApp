import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/TodoSlice";
import todoDetailReducer from "../features/TodoDetailSlice";

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    todoDetail: todoDetailReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;