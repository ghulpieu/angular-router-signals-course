import { Routes } from '@angular/router';

import { authGuardChild } from '../services/auth-guard';
import { canLoadAuthGuard } from '../services/can-load-auth-guard';
import { featureFlagGuard } from '../services/feature-flag-guard';
import { courseResolver } from './services/course-resolver';
import { lessonDetailResolver } from './services/lesson-detail-resolver';
import { LessonProgressService } from './services/lesson-progress-service';
import { lessonsResolver } from './services/lessons-resolver';

export const coursesRoutes: Routes = [];
