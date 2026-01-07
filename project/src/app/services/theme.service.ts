import { Injectable } from '@angular/core';

export type ThemeName = 'green' | 'blue' | 'pink' | 'orange' | 'dark' | 'cyberpunk';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private storageKey = 'userTheme';

  applyTheme(theme: string | null | undefined): void {
    const t = (theme || 'blue').toLowerCase();
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(this.storageKey, t);
  }

  applyThemeFromStorage(): void {
    const t = localStorage.getItem(this.storageKey);
    if (t) {
      document.documentElement.setAttribute('data-theme', t);
    }
  }

  clearTheme(): void {
    localStorage.removeItem(this.storageKey);
    document.documentElement.removeAttribute('data-theme');
  }
}
