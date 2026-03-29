import { createFeature, createReducer, on } from '@ngrx/store';
import { AuditActions } from './audit.actions';
import { AnswerType, answerKey } from '../models/audit.model';

export interface AuditState {
  answers: Record<string, AnswerType>;
  expandedCategories: Record<number, boolean>;
  expandedFile: Record<number, string | null>;
}

const initialState: AuditState = {
  answers: {},
  expandedCategories: {},
  expandedFile: {},
};

function clearSubsequentAnswers(
  answers: Record<string, AnswerType>,
  fileId: string,
  fromIndex: number,
  totalQuestions: number,
): Record<string, AnswerType> {
  const updated = { ...answers };
  for (let i = fromIndex; i < totalQuestions; i++) {
    delete updated[answerKey(fileId, i)];
  }
  return updated;
}

export const auditFeature = createFeature({
  name: 'audit',
  reducer: createReducer(
    initialState,

    on(AuditActions.answerSelected, (state, { fileId, questionIndex, answer, totalQuestions }) => ({
      ...state,
      answers: {
        ...clearSubsequentAnswers(state.answers, fileId, questionIndex + 1, totalQuestions),
        [answerKey(fileId, questionIndex)]: answer,
      },
    })),

    on(AuditActions.answerDeselected, (state, { fileId, questionIndex, totalQuestions }) => {
      const updated = clearSubsequentAnswers(state.answers, fileId, questionIndex, totalQuestions);
      return { ...state, answers: updated };
    }),

    on(AuditActions.categoryToggled, (state, { categoryIndex }) => ({
      ...state,
      expandedCategories: {
        ...state.expandedCategories,
        [categoryIndex]: !state.expandedCategories[categoryIndex],
      },
    })),

    on(AuditActions.fileToggled, (state, { categoryIndex, fileId }) => ({
      ...state,
      expandedFile: {
        ...state.expandedFile,
        [categoryIndex]: state.expandedFile[categoryIndex] === fileId ? null : fileId,
      },
    })),
  ),
});

export const {
  name: auditFeatureKey,
  reducer: auditReducer,
  selectAuditState,
  selectAnswers,
  selectExpandedCategories,
  selectExpandedFile,
} = auditFeature;
