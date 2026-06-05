import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../todo.model';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  @Input() todos: Todo[] = [];
  
  @Output() toggle = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() saveEdit = new EventEmitter<{id: number, text: string}>();

  editingText: string = '';

  onToggle(id: number) {
    this.toggle.emit(id);
  }

  onDelete(id: number) {
    this.delete.emit(id);
  }

  onStartEdit(todo: Todo) {
    todo.isEditing = true;
    this.editingText = todo.text;
  }

  onSaveEdit(todo: Todo) {
    if (this.editingText.trim()) {
      this.saveEdit.emit({id: todo.id, text: this.editingText.trim()});
    }
    todo.isEditing = false;
  }

  onCancelEdit(todo: Todo) {
    todo.isEditing = false;
    this.editingText = '';
  }
}
