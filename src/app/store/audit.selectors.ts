import { createSelector } from '@ngrx/store';
import { selectAnswers, selectExpandedCategories, selectExpandedFile } from './audit.reducer';
import { answerKey, ANSWER_GROUP_MAP, AnswerGroup } from '../models/audit.model';
import { TOTAL_QUESTIONS } from '../data/audit-data';

export const selectGlobalProgress = createSelector(
  selectAnswers,
  (answers) => ({
    answered: Object.keys(answers).length,
    total: TOTAL_QUESTIONS,
    percentage: TOTAL_QUESTIONS > 0
      ? Math.round((Object.keys(answers).length / TOTAL_QUESTIONS) * 100)
      : 0,
  }),
);

export const selectFileProgress = (fileId: string, totalQuestions: number) =>
  createSelector(selectAnswers, (answers) => {
    let count = 0;
    for (let i = 0; i < totalQuestions; i++) {
      if (answers[answerKey(fileId, i)]) count++;
    }
    return { answered: count, total: totalQuestions, complete: count === totalQuestions };
  });

export const selectCategoryProgress = (fileIds: readonly string[], questionsPerFile: readonly number[]) =>
  createSelector(selectAnswers, (answers) => {
    let answered = 0;
    let total = 0;
    fileIds.forEach((fileId, idx) => {
      const qCount = questionsPerFile[idx];
      total += qCount;
      for (let i = 0; i < qCount; i++) {
        if (answers[answerKey(fileId, i)]) answered++;
      }
    });
    return { answered, total };
  });

export const selectAnswer = (fileId: string, questionIndex: number) =>
  createSelector(selectAnswers, (answers) => answers[answerKey(fileId, questionIndex)] ?? null);

export const selectLockedGroup = (fileId: string, questionIndex: number) =>
  createSelector(selectAnswers, (answers): AnswerGroup | null => {
    if (questionIndex === 0) return null;
    for (let i = questionIndex - 1; i >= 0; i--) {
      const ans = answers[answerKey(fileId, i)];
      if (ans) return ANSWER_GROUP_MAP[ans];
    }
    return null;
  });

export const selectIsCategoryExpanded = (categoryIndex: number) =>
  createSelector(selectExpandedCategories, (expanded) => !!expanded[categoryIndex]);

export const selectExpandedFileForCategory = (categoryIndex: number) =>
  createSelector(selectExpandedFile, (expanded) => expanded[categoryIndex] ?? null);
