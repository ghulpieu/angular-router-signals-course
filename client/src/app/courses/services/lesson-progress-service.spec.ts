import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { LessonProgressService } from './lesson-progress-service';

describe('LessonProgressService', () => {
  let service: LessonProgressService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LessonProgressService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LessonProgressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
