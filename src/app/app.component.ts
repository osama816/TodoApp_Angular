import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from './todo.model';
import { TodoAddComponent } from './todo-add/todo-add.component';
import { TodoListComponent } from './todo-list/todo-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TodoAddComponent, TodoListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'todo-app';
  todos: Todo[] = [];

  addTodo(text: string) {
    this.todos.push({
      id: Date.now(),
      text: text,
      completed: false
    });
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  saveEdit(event: {id: number, text: string}) {
    const todo = this.todos.find(t => t.id === event.id);
    if (todo) {
      todo.text = event.text;
    }
  }
}
