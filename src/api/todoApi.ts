import type { Todo } from "../features/types/todo";

const STORAGE_KEY = "todos";

function loadTodos(): Todo[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export async function getTodos(): Promise<{ data: Todo[] }> {
  const todos = loadTodos();
  return { data: todos };
}

export async function getTodo(id: string): Promise<Todo | null> {
  const todos = loadTodos();
  return todos.find((t) => t._id === id) || null;
}

export async function createTodo(data: Partial<Todo>): Promise<Todo> {
  const todos = loadTodos();
  const newTodo: Todo = {
    _id: crypto.randomUUID(),
    title: data.title || "",
    description: data.description || "",
    start_date: data.start_date || new Date().toISOString(),
    end_date: data.end_date || "",
    is_completed: data.is_completed || false,
    created_at: new Date().toISOString(),
  };
  todos.push(newTodo);
  saveTodos(todos);
  return newTodo;
}

export async function updateTodo(
  id: string,
  payload: Partial<Todo>
): Promise<Todo> {
  const todos = loadTodos();
  const index = todos.findIndex((t) => t._id === id);
  if (index === -1) throw new Error("Todo not found");
  todos[index] = { ...todos[index], ...payload };
  saveTodos(todos);
  return todos[index];
}

export async function deleteTodo(id: string): Promise<{ message: string }> {
  const todos = loadTodos().filter((t) => t._id !== id);
  saveTodos(todos);
  return { message: "Deleted successfully" };
}
