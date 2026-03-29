import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuditHeaderComponent } from './components/audit-header/audit-header.component';
import { CategoryPanelComponent } from './components/category-panel/category-panel.component';
import { AUDIT_DATA } from './data/audit-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AuditHeaderComponent, CategoryPanelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-audit-header />
    <main class="main">
      @for (category of categories; track category.category) {
        <app-category-panel
          [category]="category"
          [categoryIndex]="$index"
        />
      }
    </main>
  `,
  styles: [`
    .main {
      max-width: 960px;
      margin: 0 auto;
      padding: 24px 16px 64px;
    }

    @media (max-width: 640px) {
      .main {
        padding: 16px 8px 48px;
      }
    }
  `],
})
export class App {
  readonly categories = AUDIT_DATA;
}
