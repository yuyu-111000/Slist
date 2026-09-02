import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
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
    MatIconModule,
    TranslateModule,
    WorklogComponent,
    QuickHistoryComponent,
    DailySummaryComponent,
    MetricPageComponent,
  ],
  template: `
    <div class="review-page">
      <mat-tab-group
        animationDuration="0ms"
        mat-stretch-tabs
      >
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>work</mat-icon>
            {{ T.MH.WORKLOG | translate }}
          </ng-template>
          <ng-template matTabContent>
            <div class="tab-content"><worklog /></div>
          </ng-template>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>history</mat-icon>
            {{ T.MH.QUICK_HISTORY | translate }}
          </ng-template>
          <ng-template matTabContent>
            <div class="tab-content"><quick-history /></div>
          </ng-template>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>summarize</mat-icon>
            {{ T.MH.DAILY_SUMMARY | translate }}
          </ng-template>
          <ng-template matTabContent>
            <div class="tab-content"><daily-summary /></div>
          </ng-template>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>analytics</mat-icon>
            {{ T.MH.METRICS | translate }}
          </ng-template>
          <ng-template matTabContent>
            <div class="tab-content"><metric-page /></div>
          </ng-template>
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
