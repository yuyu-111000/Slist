import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslateModule } from '@ngx-translate/core';
import { T } from '../../t.const';
import { PlannerComponent } from '../../features/planner/planner.component';
import { ScheduleComponent } from '../../features/schedule/schedule/schedule.component';
import { ScheduledListPageComponent } from '../scheduled-list-page/scheduled-list-page.component';

@Component({
  selector: 'plan-page',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    TranslateModule,
    PlannerComponent,
    ScheduleComponent,
    ScheduledListPageComponent,
  ],
  template: `
    <div class="plan-page">
      <mat-tab-group animationDuration="0ms" mat-stretch-tabs>
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>view_day</mat-icon>
            {{ T.MH.PLAN | translate }}
          </ng-template>
          <div class="tab-content">
            <planner />
          </div>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>view_week</mat-icon>
            {{ T.MH.REVIEW | translate }}
          </ng-template>
          <div class="tab-content">
            <schedule />
          </div>
        </mat-tab>

        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon>view_list</mat-icon>
          </ng-template>
          <div class="tab-content">
            <scheduled-list-page />
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [
    `
      .plan-page {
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
export class PlanPageComponent {
  readonly T = T;
}
