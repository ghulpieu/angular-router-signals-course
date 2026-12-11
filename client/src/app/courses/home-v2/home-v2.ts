import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { sortCoursesBySeqNo } from '../model/course';
import { CoursesService } from '../services/courses-service';

@Component({
  selector: 'home-v2',
  templateUrl: './home-v2.html',
  styleUrls: ['./home-v2.scss'],
  imports: [NgOptimizedImage],
})
export class HomeV2 {
  private readonly coursesService = inject(CoursesService);
  private readonly coursesResource = this.coursesService.allCourses();

  readonly courses = computed(() =>
    [...(this.coursesResource.value() ?? [])].sort(sortCoursesBySeqNo),
  );
}
