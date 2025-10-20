import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TodoListComponent } from '../app/components/todo-list/todo-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TodoListComponent],
  template: `
    <div class="container-fluid bg-light min-vh-100 py-4">
      <div class="row justify-content-center">
        <div class="col-12 col-lg-10 col-xl-8">
          <app-todo-list></app-todo-list>
        </div>
      </div>
    </div>
  `
})
export class AppComponent {
  title = 'Todo App - Angular 20';
}