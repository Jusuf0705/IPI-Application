import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Task = { id: string; title: string; done: boolean; createdAt: number };

@Component({
  selector: 'app-task-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-planner.component.html',
  styleUrl: './task-planner.component.scss',
})
export class TaskPlannerComponent {
  @Input() userId = 'guest';

  title = '';
  tasks: Task[] = [];

  private key() {
    return `pld_${this.userId}_tasks`;
  }

  ngOnInit() {
    this.load();
  }

  add() {
    const t = this.title.trim();
    if (!t) return;

    this.tasks.unshift({ id: crypto.randomUUID(), title: t, done: false, createdAt: Date.now() });
    this.title = '';
    this.save();
  }

  toggle(task: Task) {
    task.done = !task.done;
    this.save();
  }

  remove(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }

  private save() {
    localStorage.setItem(this.key(), JSON.stringify(this.tasks));
  }

  private load() {
    const raw = localStorage.getItem(this.key());
    if (!raw) return;
    try {
      this.tasks = JSON.parse(raw) ?? [];
    } catch {}
  }
}
