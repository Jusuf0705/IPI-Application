import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type MoodEntry = { date: string; mood: string };

@Component({
  selector: 'app-mood-tracker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mood-tracker.component.html',
  styleUrl: './mood-tracker.component.scss',
})
export class MoodTrackerComponent {
  @Input() userId = 'guest';

  moods = ['😀', '🙂', '😐', '😔', '😡'];
  selected = '🙂';
  history: MoodEntry[] = [];

  private key() {
    return `pld_${this.userId}_mood_history`;
  }

  ngOnInit() {
    this.load();
  }

  saveToday() {
    const date = new Date().toISOString().slice(0, 10);
    const idx = this.history.findIndex(h => h.date === date);
    if (idx >= 0) this.history[idx].mood = this.selected;
    else this.history.unshift({ date, mood: this.selected });

    this.save();
  }

  remove(date: string) {
    this.history = this.history.filter(h => h.date !== date);
    this.save();
  }

  private save() {
    localStorage.setItem(this.key(), JSON.stringify(this.history));
  }

  private load() {
    const raw = localStorage.getItem(this.key());
    if (!raw) return;
    try {
      this.history = JSON.parse(raw) ?? [];
    } catch {}
  }
}
