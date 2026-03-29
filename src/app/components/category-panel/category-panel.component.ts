import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngrx/store';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { AuditActions } from '../../store/audit.actions';
import { selectAnswers, selectExpandedCategories } from '../../store/audit.reducer';
import { AuditCategory, answerKey } from '../../models/audit.model';
import { FilePanelComponent } from '../file-panel/file-panel.component';

@Component({
  selector: 'app-category-panel',
  standalone: true,
  imports: [MatExpansionModule, MatIconModule, FilePanelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-expansion-panel
      [expanded]="isExpanded()"
      (afterExpand)="onOpen()"
      (afterCollapse)="onClose()"
      hideToggle
      class="category-panel"
    >
      <mat-expansion-panel-header class="category-panel__header">
        <mat-panel-title class="category-panel__title">
          <mat-icon class="category-panel__chevron">chevron_right</mat-icon>
          <span>{{ category().category }}</span>
        </mat-panel-title>
        <mat-panel-description class="category-panel__description">
          <span class="category-panel__badge">
            {{ progress().answered }}/{{ progress().total }} answered
          </span>
        </mat-panel-description>
      </mat-expansion-panel-header>

      <mat-accordion [multi]="false">
        @for (file of category().files; track file.id) {
          <app-file-panel
            [file]="file"
            [categoryIndex]="categoryIndex()"
          />
        }
      </mat-accordion>
    </mat-expansion-panel>
  `,
  styles: [`
    .category-panel {
      background: #fff;
      border-radius: 8px !important;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08) !important;
      margin-bottom: 24px;
    }

    .category-panel__header {
      font-size: 1rem;
      font-weight: 600;
      padding: 0 20px;
    }

    .category-panel__title {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #1e293b;
    }

    .category-panel__chevron {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: #94a3b8;
      transition: transform 200ms ease;
    }

    :host-context(.mat-expanded) .category-panel__chevron {
      transform: rotate(90deg);
    }

    .category-panel__description {
      justify-content: flex-end;
      flex-grow: 0;
    }

    .category-panel__badge {
      font-size: 0.75rem;
      font-weight: 500;
      color: #64748b;
      background: #f1f5f9;
      padding: 2px 10px;
      border-radius: 12px;
      white-space: nowrap;
    }
  `],
})
export class CategoryPanelComponent {
  private readonly store = inject(Store);

  readonly category = input.required<AuditCategory>();
  readonly categoryIndex = input.required<number>();

  private readonly allExpandedCategories = this.store.selectSignal(selectExpandedCategories);
  private readonly allAnswers = this.store.selectSignal(selectAnswers);

  readonly isExpanded = computed(() => !!this.allExpandedCategories()[this.categoryIndex()]);

  readonly progress = computed(() => {
    const cat = this.category();
    const answers = this.allAnswers();
    let answered = 0;
    let total = 0;
    for (const file of cat.files) {
      total += file.questions.length;
      for (let i = 0; i < file.questions.length; i++) {
        if (answers[answerKey(file.id, i)]) answered++;
      }
    }
    return { answered, total };
  });

  onOpen(): void {
    if (!this.isExpanded()) {
      this.store.dispatch(AuditActions.categoryToggled({
        categoryIndex: this.categoryIndex(),
      }));
    }
  }

  onClose(): void {
    if (this.isExpanded()) {
      this.store.dispatch(AuditActions.categoryToggled({
        categoryIndex: this.categoryIndex(),
      }));
    }
  }
}
