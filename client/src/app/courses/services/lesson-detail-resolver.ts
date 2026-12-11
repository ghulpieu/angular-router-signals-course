import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { ILessonDetail } from '../model/lesson-detail';

export const lessonDetailResolver: ResolveFn<ILessonDetail> = (route) => {
  return null!;
};
