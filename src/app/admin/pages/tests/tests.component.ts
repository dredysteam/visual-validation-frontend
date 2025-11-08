import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestsService, Test } from '../../services/tests.service';

@Component({
  selector: 'app-tests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tests.component.html',
})
export class TestsComponent implements OnInit {
  tests: Test[] = [];

  constructor(private testsService: TestsService) {}

  ngOnInit(): void {
    this.testsService.getTests().subscribe((data) => {
      this.tests = data;
    });
  }
}
