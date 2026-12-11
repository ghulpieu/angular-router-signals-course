import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { ICourse } from '../model/course';
import { courseResolver } from './course-resolver';

describe('courseResolver', () => {
  const executeResolver: ResolveFn<ICourse> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => courseResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
