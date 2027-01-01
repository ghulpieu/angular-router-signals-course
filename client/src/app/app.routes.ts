import { Routes } from '@angular/router';

import { loginMatcher } from './services/login-matcher';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/courses',
    pathMatch: 'full',
  },
  {
    matcher: loginMatcher,
    loadComponent: () => import('./login/login').then((m) => m.Login),
    data: {
      preload: true,
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About),
    data: {
      preload: true,
    },
  },
  {
    // Functional Redirect - useful if path names change, but you don't want to break legacy
    path: 'course-page/:courseUrl',
    redirectTo: ({ params }) => `/courses/${params['courseUrl']}`,
  },
  {
    path: 'courses',
    loadChildren: () => import('./courses/courses.routes').then((m) => m.coursesRoutes),
  },
  {
    path: 'fail',
    resolve: {
      x: (): Promise<void> => {
        throw new Error('resolver failed!');
      },
    },
    loadComponent: () => import('./about/about').then((m) => m.About),
  },
  {
    path: '**',
    loadComponent: () => import('./page-not-found/page-not-found').then((m) => m.PageNotFound),
  },
];
