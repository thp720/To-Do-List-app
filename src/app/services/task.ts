import { Injectable } from '@angular/core';
import { TaskModel } from '../models/task.model';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private storageKey = 'tasks';
  private tasks : TaskModel[] = [];
  constructor() {
    this.loadTasksFromLocal();
  }

  private loadTasksFromLocal(): void {
    const localData = localStorage.getItem(this.storageKey);
    if (localData) {
      this.tasks = JSON.parse(localData);
    }
  }

  private saveTasksToLocal(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }

  addTask(task : TaskModel) {
    task.id = Date.now();
    task.onDate = new Date();
    this.tasks.push(task);
    this.saveTasksToLocal();
  }

  getTasksAll(): TaskModel[] {
    return this.tasks;
  }

  getTaskById(id : number): TaskModel | undefined {
    return this.tasks.find((t) => t.id === id);
  }

  updateTask(updatedTask : TaskModel) {
    const index = this.tasks.findIndex((t) => t.id === updatedTask.id);
    if (index !== -1) {
      this.tasks[index] = updatedTask;
      this.saveTasksToLocal();
    }
  }

  toggleTaskCompletionStatus(id : number) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.isCompleted = !task.isCompleted;
      this.saveTasksToLocal();
    }
  }

  deleteTask(id : number) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.saveTasksToLocal();
  }

  getCompletedCount(): number {
    return this.tasks.filter((t) => t.isCompleted).length;
  }

  getPendingCount(): number {
    return this.tasks.filter((t) => !t.isCompleted).length;
  }
}
