export const ANSWER_TYPES = ['fit', 'non-fit', 'non-effective', 'for-discussion'] as const;
export type AnswerType = typeof ANSWER_TYPES[number];

export type AnswerGroup = 'A' | 'B';

export const ANSWER_GROUP_MAP: Record<AnswerType, AnswerGroup> = {
  'fit': 'A',
  'non-effective': 'A',
  'non-fit': 'B',
  'for-discussion': 'B',
};

export interface AnswerOption {
  readonly key: AnswerType;
  readonly label: string;
  readonly group: AnswerGroup;
}

export const ANSWER_OPTIONS: readonly AnswerOption[] = [
  { key: 'fit', label: 'Fit', group: 'A' },
  { key: 'non-effective', label: 'Non-Effective', group: 'A' },
  { key: 'non-fit', label: 'Non-Fit', group: 'B' },
  { key: 'for-discussion', label: 'For Discussion', group: 'B' },
] as const;

export interface AuditFile {
  readonly id: string;
  readonly name: string;
  readonly questions: readonly string[];
}

export interface AuditCategory {
  readonly category: string;
  readonly files: readonly AuditFile[];
}

export function answerKey(fileId: string, questionIndex: number): string {
  return `${fileId}::${questionIndex}`;
}
