import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { map } from 'rxjs';

import { ILessonsResponse, ILessonSummary } from '../model/lesson-summary';

export const lessonsResolver: ResolveFn<ILessonSummary[]> = (route) => {
  const http = inject(HttpClient);
  const courseUrl = route.paramMap.get('courseUrl');

  if (!courseUrl) {
    return [];
  }

  return http
    .get<ILessonsResponse>(`/api/lessons`, {
      params: { pageSize: '10000', courseUrl },
    })
    .pipe(map((res) => res.payload));
};
