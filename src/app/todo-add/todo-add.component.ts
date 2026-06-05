import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-add.component.html',
  styleUrl: './todo-add.component.css'
})
export class TodoAddComponent {
  newTodoText: string = '';
  @Output() todoAdded = new EventEmitter<string>();

  onAdd() {
    if (this.newTodoText.trim()) {
      this.todoAdded.emit(this.newTodoText.trim());
      this.newTodoText = '';
    }
  }
}
