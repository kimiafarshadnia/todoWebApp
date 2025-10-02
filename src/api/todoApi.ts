import type { PageParams, Todo, TodoResponse } from "../features/types/todo";
import axios from "./axios";



export const getTodos = async (params?: PageParams): Promise<TodoResponse> => {
  const response = await axios.get<TodoResponse>("/todos/get", { params });
  return response.data;
};

export const getTodo = async (id: string): Promise<Todo> => {
  const response = await axios.get<{ data: Todo }>(`/todos/${id}`);
  return response.data;
};

export const createTodo = async (payload: Partial<Todo>): Promise<Todo> => {
  const response = await axios.post<{ data: Todo }>("/todos", payload);
  return response.data.data;
};

export const updateTodo = async (
  id: string,
  payload: Partial<Todo>
): Promise<Todo> => {
  const response = await axios.put<{ data: Todo }>(`/todos/${id}`, payload);
  return response.data.data;
};

export const deleteTodo = async (id: string): Promise<{ message: string }> => {
  const response = await axios.delete<{ message: string }>(`/todos/${id}`);
  return response.data;
};
