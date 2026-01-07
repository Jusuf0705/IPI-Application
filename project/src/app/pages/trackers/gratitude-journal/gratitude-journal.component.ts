import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type GratitudeEntry = { id: string; date: string; text: string; createdAt: number };

@Component({
  selector: 'app-gratitude-journal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gratitude-journal.component.html',
  styleUrl: './gratitude-journal.component.scss',
})
export class GratitudeJournalComponent {
  @Input() userId = 'guest';

  text = '';
  entries: GratitudeEntry[] = [];

  private key() {
    return `pld_${this.userId}_gratitude`;
  }

  ngOnInit() {
    this.load();
  }

  add() {
    const t = this.text.trim();
    if (!t) return;

    const date = new Date().toISOString().slice(0, 10);
    this.entries.unshift({
      id: crypto.randomUUID(),
      date,
      text: t,
      createdAt: Date.now(),
    });
    this.text = '';
    this.save();
  }

  remove(id: string) {
    this.entries = this.entries.filter(e => e.id !== id);
    this.save();
  }

  private save() {
    localStorage.setItem(this.key(), JSON.stringify(this.entries));
  }

  private load() {
    const raw = localStorage.getItem(this.key());
    if (!raw) return;
    try {
      this.entries = JSON.parse(raw) ?? [];
    } catch {}
  }
}
