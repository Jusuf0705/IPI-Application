import { CanActivateFn } from '@angular/router';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

export const authGuard: CanActivateFn = () => {
  if (typeof window === 'undefined') return false;

  const auth = getAuth();

  return new Promise<boolean>((resolve) => {
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        window.location.href = '/login.html';
        resolve(false);
      } else {
        resolve(true);
      }
    });
  });
};
