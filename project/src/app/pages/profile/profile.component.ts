import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, UserProfile } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  loading = true;
  error: string | null = null;
  profile: UserProfile | null = null;

  constructor(private auth: AuthService) {}

  async ngOnInit() {
    this.loading = true;
    this.error = null;

    try {
      const p = await this.auth.getProfile();
      this.profile = p;

      if (!p) {
        this.error =
          'Profil nije učitan. Korisnik nije prijavljen ili ne postoji dokument users/{uid} u Firestore-u.';
      }
    } catch (e) {
      console.error('[ProfileComponent] getProfile error:', e);
      this.error = 'Došlo je do greške pri čitanju profila.';
    } finally {
      this.loading = false;
    }
  }

  get createdAtText(): string {
    const ts: any = this.profile?.createdAt;
    if (!ts) return '-';

    if (typeof ts.toDate === 'function') return ts.toDate().toLocaleString('bs-BA');
    if (typeof ts.seconds === 'number') return new Date(ts.seconds * 1000).toLocaleString('bs-BA');

    try { return new Date(ts).toLocaleString('bs-BA'); } catch { return '-'; }
  }

  logout() {
    this.auth.logout();
  }
}
