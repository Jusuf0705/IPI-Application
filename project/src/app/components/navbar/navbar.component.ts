import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  constructor(
    private auth: AuthService,
    private theme: ThemeService,
    private router: Router
  ) {}

  async logout(): Promise<void> {
    await this.auth.logout();
    this.theme.clearTheme();
    this.router.navigateByUrl('/login');
  }
}
