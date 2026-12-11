import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { ILessonsResponse, ILessonSummary } from '../model/lesson-summary';

export const lessonsResolver: ResolveFn<ILessonSummary[]> = (route) => {
  return [];
};
