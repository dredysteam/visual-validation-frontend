import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="text-2xl font-bold mb-6">Dashboard</h2>

    <div class="grid grid-cols-3 gap-6">
      <!-- Tarjeta de tests totales -->
      <div class="bg-white shadow rounded-lg p-4">
        <h3 class="text-lg font-semibold">Total Tests</h3>
        <p class="text-2xl font-bold mt-2">120</p>
      </div>

      <!-- Tarjeta de tests fallidos -->
      <div class="bg-white shadow rounded-lg p-4">
        <h3 class="text-lg font-semibold">Failed Tests</h3>
        <p class="text-2xl font-bold mt-2 text-red-500">5</p>
      </div>

      <!-- Tarjeta de tests exitosos -->
      <div class="bg-white shadow rounded-lg p-4">
        <h3 class="text-lg font-semibold">Passed Tests</h3>
        <p class="text-2xl font-bold mt-2 text-green-500">115</p>
      </div>
    </div>
  `,
})
export class DashboardComponent {}
