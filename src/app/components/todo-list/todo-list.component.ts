import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.services';
import { Todo, CreateTodo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  private todoService = inject(TodoService);

  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  newTodo: CreateTodo = {
    title: '',
    description: '',
    dueDate: undefined
  };
  isLoading = false;
  errorMessage = '';
  filter: 'all' | 'active' | 'completed' = 'all';
  searchTerm = '';

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.todoService.getAllTodos().subscribe({
      next: (todos) => {
        this.todos = todos;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Error loading todos:', error);
        this.errorMessage = 'Failed to load todos. Please check if the backend is running.';
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  addTodo(): void {
    if (!this.newTodo.title.trim()) {
      this.errorMessage = 'Please enter a todo title';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.todoService.createTodo(this.newTodo).subscribe({
      next: (createdTodo) => {
        console.log("Result Todo",this.newTodo)
        this.todos.push(createdTodo);
        this.applyFilters();
        this.resetNewTodo();
      },
      error: (error) => {
        console.error('Error creating todo:', error);
        this.errorMessage = 'Failed to create todo';
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  updateTodo(todo: Todo): void {
    this.todoService.updateTodo(todo.id, {
      title: todo.title,
      description: todo.description,
      isCompleted: todo.isCompleted,
      dueDate: todo.dueDate
    }).subscribe({
      error: (error) => {
        console.error('Error updating todo:', error);
        this.errorMessage = 'Failed to update todo';
      }
    });
  }

  deleteTodo(id: number): void {
    if (!confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    this.todoService.deleteTodo(id).subscribe({
      next: () => {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.applyFilters();
      },
      error: (error) => {
        console.log({error})
        console.error('Error deleting todo:', error);
        this.errorMessage = 'Failed to delete todo';
      }
    });
  }

  applyFilters(): void {
    let filtered = this.todos;

    if (this.filter === 'active') {
      filtered = filtered.filter(todo => !todo.isCompleted);
    } else if (this.filter === 'completed') {
      filtered = filtered.filter(todo => todo.isCompleted);
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(todo =>
        todo.title.toLowerCase().includes(term) ||
        (todo.description && todo.description.toLowerCase().includes(term))
      );
    }

    this.filteredTodos = filtered;
  }

  onFilterChange(filter: 'all' | 'active' | 'completed'): void {
    this.filter = filter;
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  clearCompleted(): void {
    const completedTodos = this.todos.filter(todo => todo.isCompleted);
    if (completedTodos.length === 0) return;

    if (!confirm(`Are you sure you want to delete ${completedTodos.length} completed todos?`)) {
      return;
    }

    completedTodos.forEach(todo => {
      this.todoService.deleteTodo(todo.id).subscribe({
        next: () => {
          this.todos = this.todos.filter(t => t.id !== todo.id);
          this.applyFilters();
        },
        error: (error) => {
          console.error('Error deleting todo:', error);
          this.errorMessage = 'Failed to delete completed todos';
        }
      });
    });
  }

  getCompletedCount(): number {
    return this.todos.filter(todo => todo.isCompleted).length;
  }

  getPendingCount(): number {
    return this.todos.filter(todo => !todo.isCompleted).length;
  }

  private resetNewTodo(): void {
    this.newTodo = {
      title: '',
      description: '',
      dueDate: undefined
    };
  }
}