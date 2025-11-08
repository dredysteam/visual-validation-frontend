import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaselineService } from '../../services/baseline.service';

@Component({
  selector: 'app-baseline-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './baseline-form.component.html',
})
export class BaselineFormComponent {
  baselineName = '';
  baselineFile: File | null = null;

  constructor(private baselineService: BaselineService) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.baselineFile = input.files[0];
    }
  }

  submitBaseline() {
    if (!this.baselineName || !this.baselineFile) {
      alert('Please provide a baseline name and file.');
      return;
    }

    this.baselineService
      .uploadBaseline(this.baselineName, this.baselineFile)
      .subscribe({
        next: (response) => {
          alert(`Baseline "${this.baselineName}" uploaded successfully!`);
          console.log('Server response:', response);
          this.baselineName = '';
          this.baselineFile = null;
        },
        error: (err) => {
          console.error('Upload failed', err);
          alert('Error uploading baseline');
        },
      });
  }
}
