import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngrx/store';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { AuditActions } from '../../store/audit.actions';
import { selectAnswers, selectExpandedFile } from '../../store/audit.reducer';
import { AuditFile, answerKey } from '../../models/audit.model';
import { QuestionRowComponent } from '../question-row/question-row.component';

@Component({
  selector: 'app-file-panel',
  standalone: true,
  imports: [MatExpansionModule, MatIconModule, QuestionRowComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-expansion-panel
      [expanded]="isExpanded()"
      (afterExpand)="onOpen()"
      (afterCollapse)="onClose()"
      hideToggle
      class="file-panel"
    >
      <mat-expansion-panel-header class="file-panel__header">
        <mat-panel-title class="file-panel__title">
          <mat-icon class="file-panel__chevron">chevron_right</mat-icon>
          <span class="file-panel__id">{{ file().id }}</span>
          <span class="file-panel__name">{{ file().name }}</span>
        </mat-panel-title>
        <mat-panel-description class="file-panel__description">
          <span class="file-panel__badge" [class.file-panel__badge--complete]="progress().complete">
            {{ progress().answered }}/{{ progress().total }}
          </span>
        </mat-panel-description>
      </mat-expansion-panel-header>

      <div class="file-panel__questions">
        @for (question of file().questions; track $index) {
          <app-question-row
            [fileId]="file().id"
            [questionIndex]="$index"
            [questionText]="question"
            [totalQuestions]="file().questions.length"
          />
        }
      </div>
    </mat-expansion-panel>
  `,
  styles: [`
    .file-panel {
      box-shadow: none !important;
      border-bottom: 1px solid #f1f5f9;
    }

    .file-panel:last-child {
      border-bottom: none;
    }

    .file-panel__header {
      padding: 0 20px 0 36px;
      font-size: 0.875rem;
    }

    .file-panel__title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 500;
      color: #1e293b;
    }

    .file-panel__chevron {
      font-size: 16px;
      width: 16px;
      height: 16px;
      color: #94a3b8;
      transition: transform 200ms ease;
    }

    :host-context(.mat-expanded) .file-panel__chevron {
      transform: rotate(90deg);
    }

    .file-panel__id {
      font-family: 'SFMono-Regular', 'Cascadia Code', 'Consolas', monospace;
      font-size: 0.7rem;
      font-weight: 600;
      color: #2563eb;
      background: #eff6ff;
      padding: 2px 8px;
      border-radius: 4px;
      white-space: nowrap;
    }

    .file-panel__name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-panel__description {
      justify-content: flex-end;
      flex-grow: 0;
    }

    .file-panel__badge {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 10px;
      color: #64748b;
      background: #f1f5f9;
      white-space: nowrap;
    }

    .file-panel__badge--complete {
      color: #15803d;
      background: #dcfce7;
    }

    .file-panel__questions {
      padding: 8px 20px 16px 52px;
    }

    @media (max-width: 640px) {
      .file-panel__header {
        padding-left: 20px;
      }
      .file-panel__questions {
        padding-left: 20px;
      }
    }
  `],
})
export class FilePanelComponent {
  private readonly store = inject(Store);

  readonly file = input.required<AuditFile>();
  readonly categoryIndex = input.required<number>();

  private readonly allExpandedFiles = this.store.selectSignal(selectExpandedFile);
  private readonly allAnswers = this.store.selectSignal(selectAnswers);

  readonly isExpanded = computed(() =>
    this.allExpandedFiles()[this.categoryIndex()] === this.file().id
  );

  readonly progress = computed(() => {
    const f = this.file();
    const answers = this.allAnswers();
    let count = 0;
    for (let i = 0; i < f.questions.length; i++) {
      if (answers[answerKey(f.id, i)]) count++;
    }
    return {
      answered: count,
      total: f.questions.length,
      complete: count === f.questions.length,
    };
  });

  onOpen(): void {
    if (!this.isExpanded()) {
      this.store.dispatch(AuditActions.fileToggled({
        categoryIndex: this.categoryIndex(),
        fileId: this.file().id,
      }));
    }
  }

  onClose(): void {
    if (this.isExpanded()) {
      this.store.dispatch(AuditActions.fileToggled({
        categoryIndex: this.categoryIndex(),
        fileId: this.file().id,
      }));
    }
  }
}
