import { inputBinding, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ICourse } from '../model/course';
import { CoursesService } from '../services/courses-service';
import { CourseEdit } from './course-edit';

describe('CourseEdit', () => {
  let fixture: ComponentFixture<CourseEdit>;
  let component: CourseEdit;
  let courseSignal: WritableSignal<ICourse>;
  let coursesServiceMock: {
    saveCourse: ReturnType<typeof vi.fn>;
  };

  const mockCourse: ICourse = {
    id: 'course-1',
    description: 'Angular 22 Deep Dive',
    category: 'BEGINNER',
    longDescription: 'A comprehensive guide to Angular 22 features.',
  } as ICourse;

  beforeEach(async () => {
    coursesServiceMock = {
      saveCourse: vi.fn().mockResolvedValue(undefined),
    };

    courseSignal = signal<ICourse>({ ...mockCourse });

    await TestBed.configureTestingModule({
      imports: [CourseEdit],
      providers: [{ provide: CoursesService, useValue: coursesServiceMock }],
    })
      // Override template to isolate component logic from external HTML/SCSS assets
      .overrideComponent(CourseEdit, {
        set: { template: '', styleUrls: [] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(CourseEdit, {
      bindings: [inputBinding('course', courseSignal)],
    });
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and initialize form state from the required course input', () => {
    expect(component).toBeTruthy();
    expect(component['model']()).toEqual({
      description: mockCourse.description,
      category: mockCourse.category,
      longDescription: mockCourse.longDescription,
    });
    expect(component['courseForm']().valid()).toBe(true);
    expect(component.hasUnsavedChanges()).toBe(false);
  });

  it('should update linkedSignal model when the course input signal changes', () => {
    const updatedCourse: ICourse = {
      ...mockCourse,
      id: 'course-2',
      description: 'Updated Course Title',
    };

    courseSignal.set(updatedCourse);
    fixture.detectChanges();

    expect(component['model']().description).toBe('Updated Course Title');
  });

  describe('Validation rules', () => {
    it('should mark description as invalid with custom message when empty', () => {
      component['courseForm'].description().value.set('');

      const fieldState = component['courseForm'].description();
      expect(fieldState.valid()).toBe(false);
      expect(fieldState.errors()).toEqual([
        expect.objectContaining({
          kind: 'required',
          message: 'Description is required',
        }),
      ]);
    });

    it('should mark category as invalid with custom message when empty', () => {
      component['courseForm'].category().value.set('');

      const fieldState = component['courseForm'].category();
      expect(fieldState.valid()).toBe(false);
      expect(fieldState.errors()).toEqual([
        expect.objectContaining({
          kind: 'required',
          message: 'Category is required',
        }),
      ]);
    });

    it('should mark longDescription as invalid with custom message when empty', () => {
      component['courseForm'].longDescription().value.set('');

      const fieldState = component['courseForm'].longDescription();
      expect(fieldState.valid()).toBe(false);
      expect(fieldState.errors()).toEqual([
        expect.objectContaining({
          kind: 'required',
          message: 'Long description is required',
        }),
      ]);
    });
  });

  describe('hasUnsavedChanges()', () => {
    it('should return false when no fields are dirty', () => {
      expect(component.hasUnsavedChanges()).toBe(false);
    });

    it('should return true when any form field becomes dirty', () => {
      component['courseForm'].description().markAsDirty();
      expect(component.hasUnsavedChanges()).toBe(true);
    });
  });

  describe('save()', () => {
    it('should call coursesService.saveCourse when the form is valid', async () => {
      component['courseForm'].description().value.set('New Description');

      component.save();
      await fixture.whenStable();

      expect(coursesServiceMock.saveCourse).toHaveBeenCalledTimes(1);
      expect(coursesServiceMock.saveCourse).toHaveBeenCalledWith('course-1', {
        description: 'New Description',
        category: 'BEGINNER',
        longDescription: 'A comprehensive guide to Angular 22 features.',
      });
    });

    it('should not call coursesService.saveCourse when the form is invalid', async () => {
      component['courseForm'].description().value.set('');

      component.save();
      await fixture.whenStable();

      expect(coursesServiceMock.saveCourse).not.toHaveBeenCalled();
    });
  });
});
