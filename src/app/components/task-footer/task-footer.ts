import { Component, Input } from '@angular/core';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-footer',
  imports: [],
  templateUrl: './task-footer.html',
  styleUrl: './task-footer.css',
})
export class TaskFooter {
  constructor(private taskService: TaskService) {

  }

  get completedCount(): number {
    return this.taskService.getCompletedCount();
  }

  get pendingCount(): number {
    return this.taskService.getPendingCount();
  }

  getProgressPercentage(): number {
    const total = this.completedCount + this.pendingCount;
    return total > 0 ? (this.completedCount / total) * 100 : 0; 
  }
}
