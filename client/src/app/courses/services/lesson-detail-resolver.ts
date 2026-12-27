import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { EMPTY } from 'rxjs';

import { ILessonDetail } from '../model/lesson-detail';

export const lessonDetailResolver: ResolveFn<ILessonDetail> = (route) => {
  const http = inject(HttpClient);
  const courseUrl = route.paramMap.get('courseUrl');
  const lessonSeqNo = route.paramMap.get('lessonSeqNo');

  if (!courseUrl || !lessonSeqNo) {
    return EMPTY;
  }

  return http.get<ILessonDetail>(`/api/lesson-details`, { params: { courseUrl, lessonSeqNo } });
};
