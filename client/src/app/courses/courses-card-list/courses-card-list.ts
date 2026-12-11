import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ICourse } from '../model/course';

@Component({
  selector: 'courses-card-list',
  templateUrl: './courses-card-list.html',
  styleUrls: ['./courses-card-list.scss'],
  imports: [NgOptimizedImage],
})
export class CoursesCardList {
  readonly courses = input<ICourse[]>([]);
  readonly coursesChanged = output();
}
