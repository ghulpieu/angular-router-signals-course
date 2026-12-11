import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { ILessonDetail } from '../model/lesson-detail';
import { lessonDetailResolver } from './lesson-detail-resolver';

describe('lessonDetailResolver', () => {
  const executeResolver: ResolveFn<ILessonDetail> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => lessonDetailResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
