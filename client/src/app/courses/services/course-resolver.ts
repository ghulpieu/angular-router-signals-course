import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';

import { ICourse } from '../model/course';

export const courseResolver: ResolveFn<ICourse> = (route) => {
  const router = inject(Router);
  //const course = router.currentNavigation()?.extras?.info?.['course'] as ICourse;
  const info = router.currentNavigation()?.extras?.info as { course?: ICourse };
  const course = info?.course;
  if (course) {
    console.log('[courseResolver] Course loaded from navigation extras info', course);
    return course;
  }

  const courseUrl = route.paramMap.get('courseUrl');
  console.log('No Course in navigation extras state, fetching from API for courseUrl:', courseUrl);
  const http = inject(HttpClient);

  return http.get<ICourse>(`/api/courses/${courseUrl}`);
};
