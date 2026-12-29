import { Component, computed, effect, inject } from '@angular/core';

import { MessagesService } from '../../shared/messages/messages-service';
import { CoursesCardList } from '../courses-card-list/courses-card-list';
import { sortCoursesBySeqNo } from '../model/course';
import { CoursesService } from '../services/courses-service';

@Component({
  selector: 'home',
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [CoursesCardList],
})
export class Home {
  private coursesService = inject(CoursesService);
  private messagesService = inject(MessagesService);

  private coursesResource = this.coursesService.allCourses();

  readonly courses = computed(() =>
    [...(this.coursesResource.value() ?? [])].sort(sortCoursesBySeqNo),
  );

  constructor() {
    effect(() => {
      const err = this.coursesResource.error();
      if (err) {
        console.log('Error:', err);
        const message = err instanceof Error ? err.message : 'Failed to load courses!';
        this.messagesService.showErrors(message);
      }
    });
  }

  reloadCourses(): void {
    this.coursesResource.reload();
  }
}
