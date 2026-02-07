import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskModel } from '../../models/task.model';
import { TaskItem } from '../task-item/task-item';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem,
            FormsModule,
            CommonModule
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input() tasks : TaskModel[] = [];;
  @Output() toggleCompletion = new EventEmitter<number>();
  @Output() editTask = new EventEmitter<TaskModel>();
  @Output() deleteTask = new EventEmitter<number>();

  onToggleCompletion(id: number) {
    this.toggleCompletion.emit(id);
  }

  onEditTask(task: TaskModel) {
    this.editTask.emit(task);
  }

  onDeleteTask(id: number) {
    this.deleteTask.emit(id);
  }
}
