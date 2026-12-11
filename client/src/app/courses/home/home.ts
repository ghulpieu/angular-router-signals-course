import { Component, computed, inject } from '@angular/core';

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

  private coursesResource = this.coursesService.allCourses();

  readonly courses = computed(() =>
    [...(this.coursesResource.value() ?? [])].sort(sortCoursesBySeqNo),
  );

  reloadCourses(): void {
    this.coursesResource.reload();
  }
}
