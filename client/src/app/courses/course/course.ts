import { NgOptimizedImage } from '@angular/common';
import { Component, computed, effect, inject, input, OnDestroy, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink, RouterOutlet } from '@angular/router';

import { ICourse } from '../model/course';
import { LessonProgressService } from '../services/lesson-progress-service';

export interface ICourseOutletData {
  captionsEnabled: boolean;
}
export interface ICaptionsConfig {
  captionsEnabled: boolean;
}

@Component({
  selector: 'course',
  templateUrl: './course.html',
  styleUrls: ['./course.scss'],
  providers: [LessonProgressService],
  imports: [NgOptimizedImage, RouterLink, RouterOutlet],
})
export class Course implements OnDestroy {
  private readonly title = inject(Title);
  protected readonly progress: LessonProgressService = inject(LessonProgressService);

  protected readonly captionsEnabled = signal(false);
  // protected readonly outletData = computed<ICourseOutletData>(() => ({
  //   captionsEnabled: this.captionsEnabled(),
  // }));
  protected readonly captionsConfig = computed<ICaptionsConfig>(() => ({
    captionsEnabled: this.captionsEnabled(),
  }));

  protected readonly progressPercent = computed(() =>
    Math.round((this.progress.visitedCount() / this.course().lessonsCount) * 100),
  );

  readonly course = input.required<ICourse>();
  readonly couponCode = input<string>();

  constructor() {
    console.log('[Course] created');
    effect(() => {
      const course = this.course();
      this.title.setTitle(course.description);
      this.progress.initialize(course.url);
    });
  }

  onActivate(component: unknown): void {
    console.log('[Course outlet] activated:', (component as unknown)?.constructor?.name);
  }

  onDeactivate(component: unknown): void {
    console.log('[Course outlet] deactivated:', (component as unknown)?.constructor?.name);
  }

  ngOnDestroy(): void {
    console.log('[Course] destroyed');
  }
}
