import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { ICourse } from '../model/course';

export const courseResolver: ResolveFn<ICourse> = async (route) => {
  const courseUrl = route.paramMap.get('courseUrl');
  const http = inject(HttpClient);

  return firstValueFrom(http.get<ICourse>(`/api/courses/${courseUrl}`));
};
