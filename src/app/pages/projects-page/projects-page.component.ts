import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TranslateModule } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';

import { selectUnarchivedVisibleProjects } from '../../features/project/store/project.selectors';

@Component({
  selector: 'projects-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    TranslateModule,
  ],
  template: `
    <div class="projects-page">
      <div class="projects-header">
        <h2>Projects</h2>
        <button mat-icon-button>
          <mat-icon>add</mat-icon>
        </button>
      </div>

      <mat-list>
        @for (project of projects(); track project.id) {
          <a mat-list-item [routerLink]="['/project', project.id, 'tasks']">
            <mat-icon matListItemIcon>{{ project.icon || 'folder' }}</mat-icon>
            <span matListItemTitle>{{ project.title }}</span>
          </a>
        }
      </mat-list>

      @if (projects().length === 0) {
        <div class="empty-state">
          <mat-icon>folder_open</mat-icon>
          <p>No projects yet. Create one to get started.</p>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .projects-page {
        padding: 16px;
      }
      .projects-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      .projects-header h2 {
        margin: 0;
      }
      .empty-state {
        text-align: center;
        padding: 32px;
        color: var(--mdc-theme-text-secondary-on-background);
      }
      .empty-state mat-icon {
        font-size: 48px;
        width: 48px;
        height: 48px;
        margin-bottom: 16px;
      }
    `,
  ],
})
export class ProjectsPageComponent {
  private readonly _store = inject(Store);

  readonly projects = toSignal(this._store.select(selectUnarchivedVisibleProjects), {
    initialValue: [],
  });
}
