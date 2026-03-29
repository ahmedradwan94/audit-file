import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { Store } from '@ngrx/store';
import { AuditActions } from '../../store/audit.actions';
import { selectAnswers } from '../../store/audit.reducer';
import {
  ANSWER_OPTIONS,
  ANSWER_GROUP_MAP,
  AnswerOption,
  answerKey,
} from '../../models/audit.model';

@Component({
  selector: 'app-question-row',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="question-row" [class]="rowClass()">
      <div class="question-row__badge">Q{{ questionIndex() + 1 }}</div>
      <div class="question-row__content">
        <p class="question-row__text">{{ questionText() }}</p>
        <div class="question-row__pills">
          @for (option of answerOptions; track option.key) {
            <button
              type="button"
              class="pill"
              [class]="pillClass(option)"
              [disabled]="isPillDisabled(option)"
              [attr.aria-label]="pillAriaLabel(option)"
              (click)="onPillClick(option)"
            >
              {{ option.label }}
              @if (isPillDisabled(option)) {
                <span class="pill__lock" aria-hidden="true">&#x1f512;</span>
              }
            </button>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .question-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 12px;
      border-left: 3px solid transparent;
      transition: border-color 200ms ease;
    }

    .question-row + .question-row {
      border-top: 1px solid #f1f5f9;
    }

    .question-row--fit { border-left-color: #15803d; }
    .question-row--non-fit { border-left-color: #dc2626; }
    .question-row--non-effective { border-left-color: #d97706; }
    .question-row--for-discussion { border-left-color: #7c3aed; }

    .question-row__badge {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #f1f5f9;
      color: #64748b;
      font-size: 0.7rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .question-row__content {
      flex: 1;
      min-width: 0;
    }

    .question-row__text {
      font-size: 0.85rem;
      color: #334155;
      margin-bottom: 8px;
      line-height: 1.4;
    }

    .question-row__pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    /* Pill base */
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 5px 14px;
      border-radius: 20px;
      font-family: inherit;
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
      border: 1.5px solid;
      transition: all 150ms ease;
      outline: none;
    }

    .pill:focus-visible {
      box-shadow: 0 0 0 2px #fff, 0 0 0 4px #2563eb;
    }

    .pill__lock { font-size: 0.65rem; }

    /* Fit */
    .pill--fit {
      background: var(--pill-fit-bg);
      color: var(--pill-fit-text);
      border-color: var(--pill-fit-border);
    }
    .pill--fit:hover:not(.pill--selected):not(:disabled) {
      background: var(--pill-fit-hover);
    }
    .pill--fit.pill--selected {
      background: var(--pill-fit-selected-bg);
      color: #fff;
      border-color: var(--pill-fit-selected-bg);
    }

    /* Non-Effective */
    .pill--non-effective {
      background: var(--pill-non-effective-bg);
      color: var(--pill-non-effective-text);
      border-color: var(--pill-non-effective-border);
    }
    .pill--non-effective:hover:not(.pill--selected):not(:disabled) {
      background: var(--pill-non-effective-hover);
    }
    .pill--non-effective.pill--selected {
      background: var(--pill-non-effective-selected-bg);
      color: #fff;
      border-color: var(--pill-non-effective-selected-bg);
    }

    /* Non-Fit */
    .pill--non-fit {
      background: var(--pill-non-fit-bg);
      color: var(--pill-non-fit-text);
      border-color: var(--pill-non-fit-border);
    }
    .pill--non-fit:hover:not(.pill--selected):not(:disabled) {
      background: var(--pill-non-fit-hover);
    }
    .pill--non-fit.pill--selected {
      background: var(--pill-non-fit-selected-bg);
      color: #fff;
      border-color: var(--pill-non-fit-selected-bg);
    }

    /* For Discussion */
    .pill--for-discussion {
      background: var(--pill-for-discussion-bg);
      color: var(--pill-for-discussion-text);
      border-color: var(--pill-for-discussion-border);
    }
    .pill--for-discussion:hover:not(.pill--selected):not(:disabled) {
      background: var(--pill-for-discussion-hover);
    }
    .pill--for-discussion.pill--selected {
      background: var(--pill-for-discussion-selected-bg);
      color: #fff;
      border-color: var(--pill-for-discussion-selected-bg);
    }

    /* Disabled */
    .pill:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    @media (max-width: 640px) {
      .question-row {
        flex-direction: column;
        gap: 8px;
      }
      .question-row__pills { gap: 6px; }
      .pill {
        padding: 4px 10px;
        font-size: 0.7rem;
      }
    }
  `],
})
export class QuestionRowComponent {
  private readonly store = inject(Store);

  readonly fileId = input.required<string>();
  readonly questionIndex = input.required<number>();
  readonly questionText = input.required<string>();
  readonly totalQuestions = input.required<number>();

  readonly answerOptions = ANSWER_OPTIONS;

  private readonly allAnswers = this.store.selectSignal(selectAnswers);

  readonly currentAnswer = computed(() => {
    const key = answerKey(this.fileId(), this.questionIndex());
    return this.allAnswers()[key] ?? null;
  });

  private readonly lockedGroup = computed(() => {
    const fId = this.fileId();
    const qIdx = this.questionIndex();
    if (qIdx === 0) return null;
    const answers = this.allAnswers();
    for (let i = qIdx - 1; i >= 0; i--) {
      const ans = answers[answerKey(fId, i)];
      if (ans) return ANSWER_GROUP_MAP[ans];
    }
    return null;
  });

  readonly rowClass = computed(() => {
    const answer = this.currentAnswer();
    return answer ? `question-row question-row--${answer}` : 'question-row';
  });

  pillClass(option: AnswerOption): string {
    const classes = [`pill--${option.key}`];
    if (this.currentAnswer() === option.key) classes.push('pill--selected');
    return classes.join(' ');
  }

  isPillDisabled(option: AnswerOption): boolean {
    const locked = this.lockedGroup();
    if (!locked) return false;
    return option.group !== locked && this.currentAnswer() !== option.key;
  }

  pillAriaLabel(option: AnswerOption): string {
    let label = option.label;
    if (this.currentAnswer() === option.key) label += ' (selected)';
    if (this.isPillDisabled(option)) label += ' (locked)';
    return label;
  }

  onPillClick(option: AnswerOption): void {
    if (this.currentAnswer() === option.key) {
      this.store.dispatch(AuditActions.answerDeselected({
        fileId: this.fileId(),
        questionIndex: this.questionIndex(),
        totalQuestions: this.totalQuestions(),
      }));
    } else {
      this.store.dispatch(AuditActions.answerSelected({
        fileId: this.fileId(),
        questionIndex: this.questionIndex(),
        answer: option.key,
        totalQuestions: this.totalQuestions(),
      }));
    }
  }
}
