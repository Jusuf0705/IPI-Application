import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WaterIntakeTrackerComponent } from '../trackers/water-intake-tracker/water-intake-tracker.component';
import { HabitTrackerComponent } from '../trackers/habit-tracker/habit-tracker.component';
import { TaskPlannerComponent } from '../trackers/task-planner/task-planner.component';
import { MoodTrackerComponent } from '../trackers/mood-tracker/mood-tracker.component';
import { GratitudeJournalComponent } from '../trackers/gratitude-journal/gratitude-journal.component';
import { DailyReflectionComponent } from '../trackers/daily-reflection/daily-reflection.component';

type TrackerKey = 'water' | 'habits' | 'tasks' | 'mood' | 'gratitude' | 'reflection';

interface TrackerCard {
  key: TrackerKey;
  title: string;
  desc: string;
  icon: string;
}

@Component({
  selector: 'app-my-trackers',
  standalone: true,
  imports: [
    CommonModule,
    WaterIntakeTrackerComponent,
    HabitTrackerComponent,
    TaskPlannerComponent,
    MoodTrackerComponent,
    GratitudeJournalComponent,
    DailyReflectionComponent,
  ],
  templateUrl: './my-trackers.component.html',
  styleUrl: './my-trackers.component.scss',
})
export class MyTrackersComponent {
  userId = this.getUserId();

  cards: TrackerCard[] = [
    { key: 'water', title: 'Water Intake', desc: 'Prati unos vode za danas', icon: '💧' },
    { key: 'habits', title: 'Habit Tracker', desc: 'Navike + done status', icon: '✅' },
    { key: 'tasks', title: 'Task Planner', desc: 'Mini To-Do lista', icon: '🧩' },
    { key: 'mood', title: 'Mood Tracker', desc: 'Raspoloženje po danu', icon: '🙂' },
    { key: 'gratitude', title: 'Gratitude Journal', desc: 'Zapis zahvalnosti', icon: '🙏' },
    { key: 'reflection', title: 'Daily Reflection', desc: 'Refleksija za dan', icon: '📝' },
  ];

  enabled: Record<TrackerKey, boolean> = {
    water: false,
    habits: false,
    tasks: false,
    mood: false,
    gratitude: false,
    reflection: false,
  };

  private enabledKey() {
    return `pld_${this.userId}_enabledModules`;
  }

  constructor() {
    this.loadEnabled();
  }

  toggle(key: TrackerKey) {
    this.enabled[key] = !this.enabled[key];
    this.saveEnabled();
  }

  enableAll() {
    for (const c of this.cards) this.enabled[c.key] = true;
    this.saveEnabled();
  }

  disableAll() {
    for (const c of this.cards) this.enabled[c.key] = false;
    this.saveEnabled();
  }

  private saveEnabled() {
    localStorage.setItem(this.enabledKey(), JSON.stringify(this.enabled));
  }

  private loadEnabled() {
    const raw = localStorage.getItem(this.enabledKey());
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      this.enabled = { ...this.enabled, ...parsed };
    } catch {
      // ignore
    }
  }

  private getUserId(): string {
        return 'guest'; 
  }
}
