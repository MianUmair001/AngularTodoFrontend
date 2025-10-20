export interface Todo {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdDate: Date;
  dueDate?: Date;
}

export interface CreateTodo {
  title: string;
  description?: string;
  dueDate?: Date;
}

export interface UpdateTodo {
  title: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: Date;
}