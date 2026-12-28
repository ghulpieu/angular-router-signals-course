import { Component, effect, inject, input, linkedSignal } from '@angular/core';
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
  private readonly router = inject(Router);

  protected readonly model = linkedSignal(() => ({
    description: this.course().description,
    category: this.course().category,
    longDescription: this.course().longDescription,
  }));

  protected readonly course = input.required<ICourse>();

  protected readonly courseForm = form(this.model, (s) => {
    required(s.description, { message: 'Description is required' });
    required(s.category, { message: 'Category is required' });
    required(s.longDescription, { message: 'Long description is required' });
  });

  readonly courseUrl = input<string>();
  readonly mode = input<'edit' | 'create'>();
  constructor() {
    effect(() => {
      console.log('Course URL:', this.courseUrl());
      console.log('Mode query param:', this.mode());
    });
  }

  hasUnsavedChanges(): boolean {
    return this.courseForm().dirty();
  }

  save(): void {
    void submit(this.courseForm, async () => {
      await this.coursesService.saveCourse(this.course().id, this.model());
    });
  }

  async cancel(): Promise<void> {
    await this.router.navigate(['/courses'], {
      info: { skipConfirm: true },
    });
  }
}
