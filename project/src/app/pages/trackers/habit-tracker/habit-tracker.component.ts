import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Habit = { id: string; title: string; done: boolean; createdAt: number };

@Component({
  selector: 'app-habit-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './habit-tracker.component.html',
  styleUrl: './habit-tracker.component.scss',
})
export class HabitTrackerComponent {
  @Input() userId = 'guest';

  title = '';
  habits: Habit[] = [];

  private key() {
    return `pld_${this.userId}_habits`;
  }

  ngOnInit() {
    this.load();
  }

  add() {
    const t = this.title.trim();
    if (!t) return;

    this.habits.unshift({
      id: crypto.randomUUID(),
      title: t,
      done: false,
      createdAt: Date.now(),
    });
    this.title = '';
    this.save();
  }

  toggle(h: Habit) {
    h.done = !h.done;
    this.save();
  }

  remove(id: string) {
    this.habits = this.habits.filter(h => h.id !== id);
    this.save();
  }

  private save() {
    localStorage.setItem(this.key(), JSON.stringify(this.habits));
  }

  private load() {
    const raw = localStorage.getItem(this.key());
    if (!raw) return;
    try {
      this.habits = JSON.parse(raw) ?? [];
    } catch {}
  }
}
