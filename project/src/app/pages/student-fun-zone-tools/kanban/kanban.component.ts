import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


type Status = 'todo' | 'progress' | 'done';

interface TaskItem {
  id: string;
  text: string;
}

interface BoardState {
  todo: TaskItem[];
  progress: TaskItem[];
  done: TaskItem[];
}

const STORAGE_KEY = 'kanban_board_state_v1';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.scss'],
})
export class KanbanComponent implements OnInit {
  isAddModalOpen = false;
  isClearModalOpen = false;

  taskText = '';

  tasks: BoardState = {
    todo: [],
    progress: [],
    done: [],
  };

  private draggingTaskId: string | null = null;

  ngOnInit(): void {
    this.loadFromStorage();
  }

  openAddModal(): void {
    this.isAddModalOpen = true;
    this.taskText = '';
  }

  closeAddModal(): void {
    this.isAddModalOpen = false;
    this.taskText = '';
  }

  openClearModal(): void {
    this.isClearModalOpen = true;
  }

  closeClearModal(): void {
    this.isClearModalOpen = false;
  }

  onBackdropClick(e: MouseEvent, which: 'add' | 'clear'): void {
    const target = e.target as HTMLElement;
    if (!target.classList.contains('modal')) return;

    if (which === 'add') this.closeAddModal();
    if (which === 'clear') this.closeClearModal();
  }

  addTask(): void {
    const text = this.taskText.trim();
    if (!text) return;

    const task: TaskItem = { id: this.uid(), text };
    this.tasks.todo.push(task);
    this.persist();
    this.closeAddModal();
  }

  deleteTask(id: string): void {
    const removed =
      this.removeFrom('todo', id) ||
      this.removeFrom('progress', id) ||
      this.removeFrom('done', id);

    if (removed) this.persist();
  }

  clearBoard(): void {
    this.tasks.todo = [];
    this.tasks.progress = [];
    this.tasks.done = [];
    this.persist();
    this.closeClearModal();
  }

  onDragStart(taskId: string): void {
    this.draggingTaskId = taskId;
  }

  onDragEnd(): void {
    this.draggingTaskId = null;
  }

  onDragOver(e: DragEvent): void {
    e.preventDefault();
  }

  onDrop(e: DragEvent, status: Status): void {
    e.preventDefault();
    if (!this.draggingTaskId) return;

    const task = this.findById(this.draggingTaskId);
    if (!task) return;

    this.removeFrom('todo', task.id);
    this.removeFrom('progress', task.id);
    this.removeFrom('done', task.id);

    this.tasks[status].push(task);
    this.persist();
  }

  saveBoard(): void {
  this.persist();
  alert('Kanban ploča je sačuvana.');
}


  trackById(_: number, item: TaskItem): string {
    return item.id;
  }

  private uid(): string {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  private findById(id: string): TaskItem | null {
    return (
      this.tasks.todo.find(t => t.id === id) ||
      this.tasks.progress.find(t => t.id === id) ||
      this.tasks.done.find(t => t.id === id) ||
      null
    );
  }

  private removeFrom(status: Status, id: string): boolean {
    const idx = this.tasks[status].findIndex(t => t.id === id);
    if (idx === -1) return false;
    this.tasks[status].splice(idx, 1);
    return true;
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as BoardState;
      if (!parsed?.todo || !parsed?.progress || !parsed?.done) return;
      this.tasks = parsed;
    } catch {}
  }
}
