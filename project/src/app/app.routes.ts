import { Routes } from '@angular/router';
import { ProfileComponent } from './pages/profile/profile.component';
import { StudentFunZoneComponent } from './pages/student-fun-zone/student-fun-zone.component';
import { MyTrackersComponent } from './pages/my-trackers/my-trackers.component';
import { authGuard } from './guards/auth.guard';

import { WhiteboardComponent } from './pages/student-fun-zone-tools/whiteboard/whiteboard.component';
import { KanbanComponent } from './pages/student-fun-zone-tools/kanban/kanban.component';
import { VisionboardComponent } from './pages/student-fun-zone-tools/visionboard/visionboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'profile', pathMatch: 'full' },

  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },

  { path: 'student-fun-zone', component: StudentFunZoneComponent, canActivate: [authGuard] },

  { path: 'student-fun-zone-tools/whiteboard', component: WhiteboardComponent, canActivate: [authGuard] },
  { path: 'student-fun-zone-tools/kanban', component: KanbanComponent, canActivate: [authGuard] },
  { path: 'student-fun-zone-tools/visionboard', component: VisionboardComponent, canActivate: [authGuard] },

  { path: 'my-trackers', component: MyTrackersComponent, canActivate: [authGuard] },

  { path: '**', redirectTo: 'profile' }
];
