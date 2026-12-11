export interface ILessonSummary {
  id: number;
  description: string;
  duration: string;
  seqNo: number;
  courseId: number;
}

export interface ILessonsResponse {
  payload: ILessonSummary[];
}
