import { Component } from '@angular/core';
import { TaskService } from './services/task';
import { TaskModel } from './models/task.model';
import { TaskFooter } from './components/task-footer/task-footer';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { FormsModule } from '@angular/forms';
import { TaskItem } from './components/task-item/task-item';

@Component({
  selector: 'app-root',
  imports: [TaskFooter,
            TaskForm,
            TaskList,
            FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tasks : TaskModel[] = [];
  editingTask : TaskModel | null = null;
  constructor(private taskService : TaskService) {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasksAll();
  }

  onAddTask(task : TaskModel) {
    if (this.editingTask){
      task.id = this.editingTask.id;
      this.taskService.updateTask(task);
      this.editingTask = null;
    }
    else {
      this.taskService.addTask(task);
    }
    this.loadTasks();
  }

  onUpdateTask(task : TaskModel) {
    // this.taskService.updateTask(task);
    console.log("Editing task:", task.title);
    this.editingTask = task;
    // this.loadTasks();
  }

  onDeleteTask(id : number) {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }

  onToggleCompletion(id : number) {
    this.taskService.toggleTaskCompletionStatus(id);
    this.loadTasks();
  }
}
