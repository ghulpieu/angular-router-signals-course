import { Component, effect, inject, input, OnDestroy, Signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, ROUTER_OUTLET_DATA, RouterLink } from '@angular/router';

import { VideoPlaceholder } from '../../shared/video-placeholder/video-placeholder';
import { ICaptionsConfig } from '../course/course';
import { ILessonDetail } from '../model/lesson-detail';
import { LessonProgressService } from '../services/lesson-progress-service';

@Component({
  selector: 'lesson',
  templateUrl: './lesson-detail.html',
  styleUrls: ['./lesson-detail.scss'],
  imports: [VideoPlaceholder, RouterLink],
})
export class LessonDetail implements OnDestroy {
  private readonly title = inject(Title);
  private readonly progress = inject(LessonProgressService);

  protected readonly captionsConfig = inject(ROUTER_OUTLET_DATA) as Signal<ICaptionsConfig>;
  protected readonly route = inject(ActivatedRoute);

  readonly lesson = input<ILessonDetail>();
  readonly courseUrl = input<string>();

  constructor() {
    console.log('[LessonDetail] created');
    effect(() => {
      const lesson = this.lesson();
      if (lesson) {
        this.title.setTitle(lesson.description);
        void this.progress.markVisited(lesson.seqNo);
      }
    });
  }

  reloadLesson(): void {
    /* empty */
  }

  ngOnDestroy(): void {
    console.log('[LessonDetail] destroyed');
  }
}
