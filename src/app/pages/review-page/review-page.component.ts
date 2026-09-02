import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslateModule } from '@ngx-translate/core';
import { T } from '../../t.const';
import { WorklogComponent } from '../../features/worklog/worklog.component';
import { QuickHistoryComponent } from '../../features/quick-history/quick-history.component';
import { DailySummaryComponent } from '../daily-summary/daily-summary.component';
import { MetricPageComponent } from '../metric-page/metric-page.component';

@Component({
  selector: 'review-page',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    TranslateModule,
    WorklogComponent,
    QuickHistoryComponent,
    DailySummaryComponent,
    MetricPageComponent,
  ],
  template: `
    <div class="review-page">
      <mat-tab-group animationDuration="0ms" mat-stretch-tabs>
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>work</mat-icon>
            {{ T.SCHEDULE.WORKLOG | translate }}
          </ng-template>
          <div class="tab-content">
            <worklog />
          </div>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>history</mat-icon>
          </ng-template>
          <div class="tab-content">
            <quick-history />
          </div>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>summarize</mat-icon>
          </ng-template>
          <div class="tab-content">
            <daily-summary />
          </div>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>analytics</mat-icon>
          </ng-template>
          <div class="tab-content">
            <metric-page />
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [
    `
      .review-page {
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .tab-content {
        padding: 16px;
        height: 100%;
      }
      mat-tab-group {
        height: 100%;
      }
    `,
  ],
})
export class ReviewPageComponent {
  readonly T = T;
}
