import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ThemeService } from './services/theme.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  constructor(
    private theme: ThemeService,
    private auth: AuthService
  ) {}

  async ngOnInit(): Promise<void> {
    this.theme.applyThemeFromStorage();

    try {
      const profile = await this.auth.getProfile();
      if (profile?.theme) {
        this.theme.applyTheme(profile.theme);
      }
    } catch (e) {
      console.warn('[AppComponent] Theme/profile load failed:', e);
    }
  }
}
