import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskModel } from '../../models/task.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task-item',
  imports: [DatePipe],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  @Input() task !: any;
  @Output() toggleCompletion = new EventEmitter<number>();
  @Output() editTask = new EventEmitter<TaskModel>();
  @Output() deleteTask = new EventEmitter<number>();

  isEditing : boolean = false;

  onToggle() {
    this.toggleCompletion.emit(this.task.id);
  }

  onEdit() {
    this.editTask.emit(this.task);
  }

  onDelete() {
    this.deleteTask.emit(this.task.id);
  }
}
