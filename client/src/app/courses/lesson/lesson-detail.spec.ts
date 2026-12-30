import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, ROUTER_OUTLET_DATA } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ICaptionsConfig } from '../course/course';
import { ILessonDetail } from '../model/lesson-detail';
import { LessonProgressService } from '../services/lesson-progress-service';
import { LessonDetail } from './lesson-detail';

describe('LessonDetail', () => {
  let component: LessonDetail;
  let fixture: ComponentFixture<LessonDetail>;

  // Mock signals & services
  const mockCaptionsConfig = signal<ICaptionsConfig>({ captionsEnabled: false });

  const mockTitleService = {
    setTitle: vi.fn(),
  };

  const mockProgressService = {
    markVisited: vi.fn().mockResolvedValue(undefined),
  };

  const mockLesson: ILessonDetail = {
    id: 1,
    description: 'Introduction to Angular Signals',
    duration: '05:30',
    seqNo: 1,
    courseId: 1,
    videoId: 'abc123xyz',
    first: true,
    last: false,
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    mockCaptionsConfig.set({ captionsEnabled: false });

    await TestBed.configureTestingModule({
      imports: [LessonDetail],
      providers: [
        provideRouter([]),
        { provide: ROUTER_OUTLET_DATA, useValue: mockCaptionsConfig },
        { provide: Title, useValue: mockTitleService },
        { provide: LessonProgressService, useValue: mockProgressService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LessonDetail);
    component = fixture.componentInstance;
  });

  it('should create the component', async () => {
    await fixture.whenStable();
    expect(component).toBeTruthy();
  });

  it('should not update title or mark progress when lesson input is undefined', async () => {
    await fixture.whenStable();

    expect(mockTitleService.setTitle).not.toHaveBeenCalled();
    expect(mockProgressService.markVisited).not.toHaveBeenCalled();
  });

  it('should update document title and mark lesson as visited when lesson input is provided', async () => {
    fixture.componentRef.setInput('lesson', mockLesson);
    fixture.componentRef.setInput('courseUrl', 'angular-signals-course');

    await fixture.whenStable();

    expect(mockTitleService.setTitle).toHaveBeenCalledTimes(1);
    expect(mockTitleService.setTitle).toHaveBeenCalledWith(mockLesson.description);

    expect(mockProgressService.markVisited).toHaveBeenCalledTimes(1);
    expect(mockProgressService.markVisited).toHaveBeenCalledWith(mockLesson.seqNo);
  });

  it('should react to updates in the lesson signal input', async () => {
    fixture.componentRef.setInput('lesson', mockLesson);
    await fixture.whenStable();

    const nextLesson: ILessonDetail = {
      ...mockLesson,
      id: 2,
      description: 'Deep Dive into Effects',
      seqNo: 2,
      first: false,
    };

    fixture.componentRef.setInput('lesson', nextLesson);
    await fixture.whenStable();

    expect(mockTitleService.setTitle).toHaveBeenLastCalledWith('Deep Dive into Effects');
    expect(mockProgressService.markVisited).toHaveBeenLastCalledWith(2);
  });

  it('should read ROUTER_OUTLET_DATA signal updates', async () => {
    await fixture.whenStable();
    expect(component['captionsConfig']()).toEqual({ captionsEnabled: false });

    mockCaptionsConfig.set({ captionsEnabled: true });
    await fixture.whenStable();

    expect(component['captionsConfig']()).toEqual({ captionsEnabled: true });
  });

  it('should execute reloadLesson without throwing', () => {
    expect(() => component.reloadLesson()).not.toThrow();
  });
});
