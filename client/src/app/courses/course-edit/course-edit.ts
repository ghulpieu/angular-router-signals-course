import { Component, inject, input, linkedSignal } from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { Router } from '@angular/router';

import { IConfirmRouteExit } from '../../shared/confirm-dialog/confirm-route-exit';
import { ICourse } from '../model/course';
import { CoursesService } from '../services/courses-service';

@Component({
  selector: 'course-edit',
  templateUrl: './course-edit.html',
  styleUrls: ['./course-edit.scss'],
  imports: [FormField],
})
export class CourseEdit implements IConfirmRouteExit {
  private readonly coursesService = inject(CoursesService);

  protected readonly model = linkedSignal(() => ({
    description: this.course().description,
    category: this.course().category,
    longDescription: this.course().longDescription,
  }));

  protected readonly courseForm = form(this.model, (s) => {
    required(s.description, { message: 'Description is required' });
    required(s.category, { message: 'Category is required' });
    required(s.longDescription, { message: 'Long description is required' });
  });

  readonly course = input.required<ICourse>();

  hasUnsavedChanges(): boolean {
    return (
      this.courseForm.description().dirty() ||
      this.courseForm.category().dirty() ||
      this.courseForm.longDescription().dirty()
    );
  }

  save(): void {
    void submit(this.courseForm, async () => {
      await this.coursesService.saveCourse(this.course().id, this.model());
    });
  }

  cancel(): void {
    /* empty */
  }
}
