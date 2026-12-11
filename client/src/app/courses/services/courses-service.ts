import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Service, Signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ICourse, ICoursesResponse } from '../model/course';
import { ILessonDetail } from '../model/lesson-detail';
import { ILessonsResponse, ILessonSummary } from '../model/lesson-summary';

@Service()
export class CoursesService {
  private http = inject(HttpClient);

  allCourses(): HttpResourceRef<ICourse[]> {
    return httpResource<ICourse[]>(() => '/api/courses', {
      defaultValue: [],
      parse: (res) => (res as ICoursesResponse).payload,
    });
  }

  courseByUrl(courseUrl: Signal<string>): HttpResourceRef<ICourse | undefined> {
    return httpResource<ICourse>(() => `/api/courses/${courseUrl()}`);
  }

  lessonsSummary(courseUrl: Signal<string>): HttpResourceRef<ILessonSummary[]> {
    return httpResource<ILessonSummary[]>(
      () => ({
        url: '/api/lessons',
        params: { pageSize: '10000', courseUrl: courseUrl() },
      }),
      {
        defaultValue: [],
        parse: (res) => (res as ILessonsResponse).payload,
      },
    );
  }

  lessonDetail(
    courseUrl: Signal<string>,
    lessonSeqNo: Signal<string>,
  ): HttpResourceRef<ILessonDetail | undefined> {
    return httpResource<ILessonDetail>(() => ({
      url: '/api/lesson-details',
      params: { courseUrl: courseUrl(), lessonSeqNo: lessonSeqNo() },
    }));
  }

  searchLessons(search: Signal<string>): HttpResourceRef<ILessonSummary[]> {
    return httpResource<ILessonSummary[]>(
      () => ({
        url: '/api/lessons',
        params: { filter: search(), pageSize: '100' },
      }),
      {
        defaultValue: [],
        parse: (res) => (res as ILessonsResponse).payload,
      },
    );
  }

  async saveCourse(courseId: string, changes: Partial<ICourse>): Promise<void> {
    await firstValueFrom(this.http.put(`/api/courses/${courseId}`, changes));
  }
}
