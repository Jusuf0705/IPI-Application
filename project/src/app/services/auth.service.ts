import { Injectable } from '@angular/core';
import {
  getAuth,
  onAuthStateChanged,
  signOut,
  setPersistence,
  browserLocalPersistence,
  User
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { initFirebase } from '../firebase-init';

export type UserProfile = {
  uid: string;
  fullName: string;
  email: string;
  theme: string;
  role: string;
  createdAt: Timestamp | null;
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private app = initFirebase();
  private auth = getAuth(this.app);
  private db = getFirestore(this.app);

  private persistenceReady: Promise<void>;

  constructor() {
    this.persistenceReady = setPersistence(this.auth, browserLocalPersistence)
      .then(() => console.log('[Auth] Persistence: LOCAL'))
      .catch(err => console.warn('[Auth] Persistence error:', err));
  }

  private async waitForUser(timeoutMs = 12000): Promise<User | null> {
    await this.persistenceReady;

    return new Promise((resolve) => {
      let finished = false;

      const unsub = onAuthStateChanged(this.auth, (user) => {
        if (finished) return;
        finished = true;
        try { unsub(); } catch {}
        resolve(user ?? null);
      });

      setTimeout(() => {
        if (finished) return;
        finished = true;
        try { unsub(); } catch {}
        resolve(this.auth.currentUser ?? null);
      }, timeoutMs);
    });
  }

  private async ensureUserDoc(user: User): Promise<void> {
    const ref = doc(this.db, 'users', user.uid);
    const snap = await getDoc(ref);

    console.log('[Profile] Firestore path:', `users/${user.uid}`, 'exists:', snap.exists());

    if (snap.exists()) return;

    await setDoc(ref, {
      fullName: user.displayName || 'Korisnik',
      email: user.email || '',
      role: 'student',
      theme: 'blue',
      createdAt: serverTimestamp()
    });

    console.log('[Profile] Created users doc for:', user.uid);
  }

  async getProfile(): Promise<UserProfile | null> {
    await this.persistenceReady;

    const user = this.auth.currentUser ?? (await this.waitForUser());
    console.log('[Profile] resolved user:', user?.uid, user?.email);

    if (!user) return null;

    await this.ensureUserDoc(user);

    const ref = doc(this.db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;

    const data = snap.data() as any;

    return {
      uid: user.uid,
      fullName: data.fullName ?? '',
      email: data.email ?? user.email ?? '',
      theme: data.theme ?? '',
      role: data.role ?? '',
      createdAt: data.createdAt ?? null
    };
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    localStorage.removeItem('userTheme');
    window.location.href = '/login.html';
  }
}
