import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Test {
  id: number;
  component: string;
  date: string;
  status: 'Passed' | 'Failed';
  screenshot?: string;
}

@Injectable({
  providedIn: 'root', // disponible en toda la app
})
export class TestsService {
  private mockTests: Test[] = [
    { id: 1, component: 'Header', date: '2025-10-04', status: 'Passed' },
    {
      id: 2,
      component: 'Login Page',
      date: '2025-10-04',
      status: 'Failed',
      screenshot: 'https://via.placeholder.com/150',
    },
    { id: 3, component: 'Dashboard', date: '2025-10-03', status: 'Passed' },
    {
      id: 4,
      component: 'Footer',
      date: '2025-10-03',
      status: 'Failed',
      screenshot: 'https://via.placeholder.com/150',
    },
  ];

  constructor() {}

  // Devuelve un observable de los tests
  getTests(): Observable<Test[]> {
    return of(this.mockTests);
  }
}
