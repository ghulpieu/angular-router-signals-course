import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { ICourse } from '../model/course';

export const courseResolver: ResolveFn<ICourse> = (route) => {
  const courseUrl = route.paramMap.get('courseUrl');
  const http = inject(HttpClient);

  return http.get<ICourse>(`/api/courses/${courseUrl}`);
};
