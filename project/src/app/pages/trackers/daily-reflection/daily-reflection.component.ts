import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type ReflectionEntry = { date: string; good: string; better: string; createdAt: number };

@Component({
  selector: 'app-daily-reflection',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-reflection.component.html',
  styleUrl: './daily-reflection.component.scss',
})
export class DailyReflectionComponent {
  @Input() userId = 'guest';

  good = '';
  better = '';
  history: ReflectionEntry[] = [];

  private key() {
    return `pld_${this.userId}_reflection`;
  }

  ngOnInit() {
    this.loadTodayIfExists();
    this.loadHistory();
  }

  saveToday() {
    const date = new Date().toISOString().slice(0, 10);
    const entry: ReflectionEntry = {
      date,
      good: this.good.trim(),
      better: this.better.trim(),
      createdAt: Date.now(),
    };

    const idx = this.history.findIndex(h => h.date === date);
    if (idx >= 0) this.history[idx] = entry;
    else this.history.unshift(entry);

    this.saveHistory();
  }

  loadFromHistory(date: string) {
    const e = this.history.find(h => h.date === date);
    if (!e) return;
    this.good = e.good;
    this.better = e.better;
  }

  remove(date: string) {
    this.history = this.history.filter(h => h.date !== date);
    this.saveHistory();
  }

  private saveHistory() {
    localStorage.setItem(this.key(), JSON.stringify(this.history));
  }

  private loadHistory() {
    const raw = localStorage.getItem(this.key());
    if (!raw) return;
    try {
      this.history = JSON.parse(raw) ?? [];
    } catch {}
  }

  private loadTodayIfExists() {
    const raw = localStorage.getItem(this.key());
    if (!raw) return;
    try {
      const arr: ReflectionEntry[] = JSON.parse(raw) ?? [];
      const today = new Date().toISOString().slice(0, 10);
      const e = arr.find(x => x.date === today);
      if (e) {
        this.good = e.good;
        this.better = e.better;
      }
    } catch {}
  }
}
