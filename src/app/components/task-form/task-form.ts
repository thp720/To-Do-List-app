import { Component, EventEmitter, Output, Input } from '@angular/core';
import { TaskModel } from '../../models/task.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule,
            CommonModule
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  @Input() editTask ?: TaskModel;
  @Output() taskAdded = new EventEmitter<TaskModel>();

  taskTitle : string = '';
  taskDescription : string = '';

  ngOnInit() {
    if (this.editTask) {
      this.taskTitle = this.editTask.title;
      this.taskDescription = this.editTask.description;
    }
  }

  onSubmit() {
    if(this.taskTitle.trim()) {
      const newTask : TaskModel = {
        id : this.editTask?.id || 0,
        title : this.taskTitle,
        description : this.taskDescription,
        isCompleted : this.editTask?.isCompleted || false,
        onDate : this.editTask?.onDate || new Date()
      };

      this.taskAdded.emit(newTask);
      this.resetForm();
    }
  }

  resetForm() {
    this.taskTitle = '';
    this.taskDescription = '';
  }
}
