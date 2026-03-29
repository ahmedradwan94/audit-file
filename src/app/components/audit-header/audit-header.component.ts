import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { selectGlobalProgress } from '../../store/audit.selectors';

@Component({
  selector: 'app-audit-header',
  standalone: true,
  imports: [MatToolbarModule, MatProgressBarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-toolbar class="audit-header">
      <h1 class="audit-header__title">Audit Files</h1>
      <div class="audit-header__progress">
        <span class="audit-header__progress-text">
          {{ progress().answered }}/{{ progress().total }} questions answered
        </span>
        <mat-progress-bar
          mode="determinate"
          [value]="progress().percentage"
          class="audit-header__progress-bar"
        />
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .audit-header {
      background: #fff;
      border-bottom: 1px solid #e2e8f0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      height: 64px;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .audit-header__title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1e293b;
    }

    .audit-header__progress {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .audit-header__progress-text {
      font-size: 0.875rem;
      font-weight: 500;
      color: #64748b;
      white-space: nowrap;
    }

    .audit-header__progress-bar {
      width: 160px;
    }

    @media (max-width: 640px) {
      .audit-header {
        flex-direction: column;
        height: auto;
        padding: 12px 16px;
        gap: 8px;
        align-items: flex-start;
      }

      .audit-header__progress-bar {
        width: 120px;
      }
    }
  `],
})
export class AuditHeaderComponent {
  private readonly store = inject(Store);
  readonly progress = this.store.selectSignal(selectGlobalProgress);
}
