import { auditFeature, AuditState } from './audit.reducer';
import { AuditActions } from './audit.actions';
import { answerKey } from '../models/audit.model';

describe('Audit Reducer', () => {
  const initialState: AuditState = {
    answers: {},
    expandedCategories: {},
    expandedFile: {},
  };

  it('should set answer and clear subsequent answers', () => {
    const stateWithAnswers: AuditState = {
      ...initialState,
      answers: {
        [answerKey('QP-001', 0)]: 'fit',
        [answerKey('QP-001', 1)]: 'non-effective',
        [answerKey('QP-001', 2)]: 'fit',
      },
    };

    const result = auditFeature.reducer(
      stateWithAnswers,
      AuditActions.answerSelected({
        fileId: 'QP-001',
        questionIndex: 0,
        answer: 'non-fit',
        totalQuestions: 5,
      }),
    );

    expect(result.answers[answerKey('QP-001', 0)]).toBe('non-fit');
    expect(result.answers[answerKey('QP-001', 1)]).toBeUndefined();
    expect(result.answers[answerKey('QP-001', 2)]).toBeUndefined();
  });

  it('should deselect answer and clear subsequent answers', () => {
    const stateWithAnswers: AuditState = {
      ...initialState,
      answers: {
        [answerKey('QP-001', 0)]: 'fit',
        [answerKey('QP-001', 1)]: 'non-effective',
      },
    };

    const result = auditFeature.reducer(
      stateWithAnswers,
      AuditActions.answerDeselected({
        fileId: 'QP-001',
        questionIndex: 0,
        totalQuestions: 5,
      }),
    );

    expect(result.answers[answerKey('QP-001', 0)]).toBeUndefined();
    expect(result.answers[answerKey('QP-001', 1)]).toBeUndefined();
  });

  it('should toggle category expansion', () => {
    const result = auditFeature.reducer(
      initialState,
      AuditActions.categoryToggled({ categoryIndex: 0 }),
    );
    expect(result.expandedCategories[0]).toBe(true);

    const result2 = auditFeature.reducer(
      result,
      AuditActions.categoryToggled({ categoryIndex: 0 }),
    );
    expect(result2.expandedCategories[0]).toBe(false);
  });

  it('should set exclusive file expansion per category', () => {
    const result = auditFeature.reducer(
      initialState,
      AuditActions.fileToggled({ categoryIndex: 0, fileId: 'QP-001' }),
    );
    expect(result.expandedFile[0]).toBe('QP-001');

    const result2 = auditFeature.reducer(
      result,
      AuditActions.fileToggled({ categoryIndex: 0, fileId: 'QP-001' }),
    );
    expect(result2.expandedFile[0]).toBeNull();

    const result3 = auditFeature.reducer(
      result,
      AuditActions.fileToggled({ categoryIndex: 0, fileId: 'QP-002' }),
    );
    expect(result3.expandedFile[0]).toBe('QP-002');
  });
});
