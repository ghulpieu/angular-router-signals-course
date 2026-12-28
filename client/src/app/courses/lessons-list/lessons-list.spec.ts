import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LessonProgressService } from '../services/lesson-progress-service';
import { LessonsList } from './lessons-list';

describe('LessonsList', () => {
  let component: LessonsList;
  let fixture: ComponentFixture<LessonsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LessonsList],
      providers: [LessonProgressService],
    }).compileComponents();

    fixture = TestBed.createComponent(LessonsList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
