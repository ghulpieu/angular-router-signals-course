import { Routes } from '@angular/router';

import { authGuard, authGuardChild } from '../services/auth-guard';
import { canLoadAuthGuard } from '../services/can-load-auth-guard';
import { confirmExitGuard } from '../services/confirm-exit-guard';
import { featureFlagGuard } from '../services/feature-flag-guard';
import { courseResolver } from './services/course-resolver';
import { lessonDetailResolver } from './services/lesson-detail-resolver';
import { LessonProgressService } from './services/lesson-progress-service';
import { lessonsResolver } from './services/lessons-resolver';

export const coursesRoutes: Routes = [
  {
    path: '',
    canMatch: [featureFlagGuard('new-home')],
    loadComponent: () => import('./home-v2/home-v2').then((m) => m.HomeV2),
  },
  {
    path: '',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'edit-course/:courseUrl',
    loadComponent: () => import('./course-edit/course-edit').then((m) => m.CourseEdit),
    resolve: {
      course: courseResolver,
    },
    canActivate: [authGuard],
    canDeactivate: [confirmExitGuard],
  },
  {
    path: ':courseUrl',
    loadComponent: () => import('./course/course').then((m) => m.Course),
    resolve: {
      course: courseResolver,
    },
    canActivate: [authGuard],
    canActivateChild: [authGuardChild],
    children: [
      {
        path: '',
        loadComponent: () => import('./lessons-list/lessons-list').then((m) => m.LessonsList),
        resolve: {
          lessons: lessonsResolver,
        },
      },
      {
        path: 'lessons/:lessonSeqNo',
        runGuardsAndResolvers: 'always',
        loadComponent: () => import('./lesson/lesson-detail').then((m) => m.LessonDetail),
        resolve: {
          lesson: lessonDetailResolver,
        },
      },
    ],
  },
];
