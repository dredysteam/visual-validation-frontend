import { Routes } from '@angular/router';
import { LayoutComponent } from './admin/layout/layout.component';
import { DashboardComponent } from './admin/pages/dashboard/dashboard.component';
import { TestsComponent } from './admin/pages/tests/tests.component';
import { BaselinesComponent } from './admin/pages/baselines/baselines.component';

export const routes: Routes = [
  {
    path: 'admin',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'tests', component: TestsComponent },
      { path: 'baselines', component: BaselinesComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'admin/dashboard', pathMatch: 'full' },
];
