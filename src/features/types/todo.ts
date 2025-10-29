export type TodoFormData = {
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  is_completed: boolean;
  created_at:string;
};

export type Todo = {
  _id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  is_completed?: boolean;
  created_at?: string;
  updated_at?: string;
};


// export interface Meta {
//   total: number;
//   page: number;
//   limit: number;
//   totalPages: number;
//   hasNextPage: boolean;
//   hasPrevPage: boolean;
// }

export interface TodoResponse {
  message: string;
  data: Todo[];
  // meta: Meta;
}

export interface TodoState {
  todos: Todo[];
  // meta: Meta;
}


export interface PageParams {
   page?: number;
  limit?: number;
  sort?: string;
  order?: string;
  title?: string;
  description?: string;
  is_completed?: boolean;
  start_date?: string;
  end_date?: string;
}

export interface FetchTodosResponse {
  data: Todo[];
  // meta: Meta;
}