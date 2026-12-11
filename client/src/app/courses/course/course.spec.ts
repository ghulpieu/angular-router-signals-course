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

  // Mock data matching ICourse
  const mockCourse: ICourse = {
    id: '1',
    url: 'angular-22-masterclass',
    description: 'Angular 22 Masterclass',
    longDescription: 'long',
    seqNo: 2405,
    iconUrl: 'https://example.com',
    price: 12.4,
    uploadedImageUrl: 'https://myimage.com/joe.jpg',
    courseListIcon: 'file.jpg',
    category: 'angular',
    lessonsCount: 10,
    // Add any other required ICourse properties here
  } as ICourse;

  // Mock services using Vitest spies and Angular signals
  const visitedCountSignal = signal(0);
  const mockProgressService = {
    visitedCount: visitedCountSignal,
    initialize: vi.fn(),
  };

  const mockTitleService = {
    setTitle: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    visitedCountSignal.set(0);

    await TestBed.configureTestingModule({
      imports: [Course],
      providers: [
        provideRouter([]), // Needed if course.html uses routerLink or router-outlet
        { provide: LessonProgressService, useValue: mockProgressService },
        { provide: Title, useValue: mockTitleService },
      ],
    })
      // Optional: Override template if you want a pure unit test without NgOptimizedImage URL errors
      // .overrideComponent(Course, { set: { template: '<div></div>' } })
      .compileComponents();

    fixture = TestBed.createComponent(Course);
    component = fixture.componentInstance;

    // 1. Set the required input BEFORE running change detection / effects
    fixture.componentRef.setInput('course', mockCourse);

    // 2. Trigger initial change detection to flush the constructor's effect()
    fixture.detectChanges();
  });

  it('should create the component and run initialization effects', () => {
    expect(component).toBeTruthy();
    expect(mockTitleService.setTitle).toHaveBeenCalledWith('Angular 22 Masterclass');
    expect(mockProgressService.initialize).toHaveBeenCalledWith('angular-22-masterclass');
  });

  it('should update title and re-initialize progress when course input changes', () => {
    const updatedCourse: ICourse = {
      ...mockCourse,
      description: 'Updated Course Title',
      url: 'updated-course-url',
    };

    fixture.componentRef.setInput('course', updatedCourse);
    fixture.detectChanges(); // Flushes the reactive effect

    expect(mockTitleService.setTitle).toHaveBeenCalledWith('Updated Course Title');
    expect(mockProgressService.initialize).toHaveBeenCalledWith('updated-course-url');
  });

  it('should compute progressPercent accurately', () => {
    // Initial state: 0 / 10 = 0%
    expect(component['progressPercent']()).toBe(0);

    // Update visitedCount signal: 3 / 10 = 30%
    visitedCountSignal.set(3);
    expect(component['progressPercent']()).toBe(30);

    // Test rounding: 1 / 3 -> 33%
    fixture.componentRef.setInput('course', { ...mockCourse, lessonsCount: 3 });
    visitedCountSignal.set(1);
    expect(component['progressPercent']()).toBe(33);
  });

  it('should compute outletData based on captionsEnabled signal', () => {
    expect(component['outletData']()).toEqual({ captionsEnabled: false });

    component['captionsEnabled'].set(true);
    expect(component['outletData']()).toEqual({ captionsEnabled: true });
  });

  it('should accept optional couponCode input', () => {
    expect(component.couponCode()).toBeUndefined();

    fixture.componentRef.setInput('couponCode', 'SAVE20');
    expect(component.couponCode()).toBe('SAVE20');
  });

  it('should log lifecycle hooks on activate, deactivate, and destroy', () => {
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
  });
});
