import { Component, inject, input, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ILessonSummary } from '../model/lesson-summary';
import { LessonProgressService } from '../services/lesson-progress-service';

@Component({
  selector: 'lessons-list',
  templateUrl: './lessons-list.html',
  styleUrls: ['./lessons-list.scss'],
  imports: [RouterLink],
})
export class LessonsList implements OnDestroy {
  protected readonly progress = inject(LessonProgressService);
  readonly lessons = input<ILessonSummary[]>([]);

  constructor() {
    console.log('[LessonsList] created');
  }

  ngOnDestroy(): void {
    console.log('[LessonsList] destroyed');
  }
}
