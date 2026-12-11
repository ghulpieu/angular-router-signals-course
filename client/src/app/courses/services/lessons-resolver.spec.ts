import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { ILessonSummary } from '../model/lesson-summary';
import { lessonsResolver } from './lessons-resolver';

describe('lessonsResolver', () => {
  const executeResolver: ResolveFn<ILessonSummary[]> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => lessonsResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
