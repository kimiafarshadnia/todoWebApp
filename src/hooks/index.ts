import type { Todo } from "../features/types/todo";

export function saveTodosToLocalStorage(todos: Todo[]) {
  localStorage.setItem("todos", JSON.stringify(todos));
}