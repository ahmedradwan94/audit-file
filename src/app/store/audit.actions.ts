import { createActionGroup, props } from '@ngrx/store';
import { AnswerType } from '../models/audit.model';

export const AuditActions = createActionGroup({
  source: 'Audit Page',
  events: {
    'Answer Selected': props<{
      fileId: string;
      questionIndex: number;
      answer: AnswerType;
      totalQuestions: number;
    }>(),
    'Answer Deselected': props<{
      fileId: string;
      questionIndex: number;
      totalQuestions: number;
    }>(),
    'Category Toggled': props<{ categoryIndex: number }>(),
    'File Toggled': props<{ categoryIndex: number; fileId: string }>(),
  },
});
