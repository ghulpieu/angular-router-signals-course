import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ICourse } from '../model/course';
import { LessonProgressService } from '../services/lesson-progress-service';
import { Course } from './course';

describe('Course', () => {
  let component: Course;
  let fixture: ComponentFixture<Course>;

  const mockCourse: Partial<ICourse> = {
    id: '1',
    description: 'Angular Testing In Depth',
    iconUrl: 'https://example.com',
    courseListIcon: 'https://example.com',
    longDescription: 'A comprehensive guide to testing Angular applications.',
    category: 'ADVANCED',
    lessonsCount: 10,
    seqNo: 1,
    url: 'angular-testing-in-depth',
    price: 50,
  };

  let mockProgressService: {
    visitedCount: ReturnType<typeof signal<number>>;
    initialize: ReturnType<typeof vi.fn>;
  };

  let mockTitleService: {
    setTitle: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    mockProgressService = {
      visitedCount: signal(0),
      initialize: vi.fn(),
    };

    mockTitleService = {
      setTitle: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [Course],
      providers: [provideRouter([]), { provide: Title, useValue: mockTitleService }],
    })
      // Override component-level provider so TestBed uses the mock
      .overrideComponent(Course, {
        set: {
          providers: [{ provide: LessonProgressService, useValue: mockProgressService }],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(Course);
    component = fixture.componentInstance;

    // Set required signal input BEFORE detectChanges / whenStable
    fixture.componentRef.setInput('course', mockCourse);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set document title and initialize progress when course input is set', () => {
    expect(mockTitleService.setTitle).toHaveBeenCalledWith('Angular Testing In Depth');
    expect(mockProgressService.initialize).toHaveBeenCalledWith('angular-testing-in-depth');
  });

  it('should update title and re-initialize progress when course input changes', async () => {
    const updatedCourse: Partial<ICourse> = {
      ...mockCourse,
      description: 'Signals Deep Dive',
      url: 'signals-deep-dive',
    };

    fixture.componentRef.setInput('course', updatedCourse);
    await fixture.whenStable();

    expect(mockTitleService.setTitle).toHaveBeenCalledWith('Signals Deep Dive');
    expect(mockProgressService.initialize).toHaveBeenCalledWith('signals-deep-dive');
  });

  it('should calculate progressPercent accurately', () => {
    // 0 of 10 lessons visited
    expect(component['progressPercent']()).toBe(0);

    // 3 of 10 lessons visited -> 30%
    mockProgressService.visitedCount.set(3);
    expect(component['progressPercent']()).toBe(30);

    // 7 of 10 lessons visited -> 70%
    mockProgressService.visitedCount.set(7);
    expect(component['progressPercent']()).toBe(70);
  });

  it('should expose captionsEnabled state through captionsConfig', () => {
    expect(component['captionsConfig']()).toEqual({ captionsEnabled: false });

    component['captionsEnabled'].set(true);
    expect(component['captionsConfig']()).toEqual({ captionsEnabled: true });
  });

  it('should log lifecycle and router outlet events', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {
      /*empty*/
    });

    class DummyLessonComponent {}
    const dummyInstance = new DummyLessonComponent();

    component.onActivate(dummyInstance);
    expect(logSpy).toHaveBeenCalledWith('[Course outlet] activated:', 'DummyLessonComponent');

    component.onDeactivate(dummyInstance);
    expect(logSpy).toHaveBeenCalledWith('[Course outlet] deactivated:', 'DummyLessonComponent');

    fixture.destroy();
    expect(logSpy).toHaveBeenCalledWith('[Course] destroyed');

    logSpy.mockRestore();
  });
});
