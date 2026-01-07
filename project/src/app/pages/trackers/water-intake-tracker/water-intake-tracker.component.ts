import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-water-intake-tracker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './water-intake-tracker.component.html',
  styleUrl: './water-intake-tracker.component.scss',
})
export class WaterIntakeTrackerComponent {
  @Input() userId = 'guest';

  todayKey = '';
  ml = 0;

  ngOnInit() {
    const today = new Date().toISOString().slice(0, 10);
    this.todayKey = `pld_${this.userId}_water_${today}`;
    this.load();
  }

  add(amount: number) {
    this.ml += amount;
    this.save();
  }

  reset() {
    this.ml = 0;
    this.save();
  }

  private save() {
    localStorage.setItem(this.todayKey, JSON.stringify({ ml: this.ml }));
  }

  private load() {
    const raw = localStorage.getItem(this.todayKey);
    if (!raw) return;
    try {
      this.ml = JSON.parse(raw).ml ?? 0;
    } catch {}
  }
}
