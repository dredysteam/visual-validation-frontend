import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaselineFormComponent } from '../baseline-form/baseline-form.component';

@Component({
  selector: 'app-baselines',
  standalone: true,
  imports: [CommonModule, BaselineFormComponent],
  templateUrl: './baselines.component.html',
})
export class BaselinesComponent {}
