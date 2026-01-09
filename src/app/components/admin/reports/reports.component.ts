import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    BaseChartDirective
  ],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent {
  reportForm: FormGroup;
  attendanceChartData!: ChartConfiguration<'bar'>['data'];
  attendanceChartOptions!: ChartOptions<'bar'>;
  feeChartData!: ChartConfiguration<'pie'>['data'];
  feeChartOptions!: ChartOptions<'pie'>;

  constructor(
    private fb: FormBuilder,
    private mockDataService: MockDataService
  ) {
    this.reportForm = this.fb.group({
      reportType: ['attendance'],
      classId: [''],
      sectionId: [''],
      startDate: [new Date()],
      endDate: [new Date()]
    });

    this.setupCharts();
  }

  private setupCharts(): void {
    // Attendance Chart
    this.attendanceChartData = {
      labels: ['Class 10A', 'Class 10B', 'Class 9A', 'Class 9B', 'Class 8A'],
      datasets: [
        {
          label: 'Attendance Rate (%)',
          data: [95, 92, 88, 94, 91],
          backgroundColor: [
            'rgba(25, 118, 210, 0.8)',
            'rgba(76, 175, 80, 0.8)',
            'rgba(255, 152, 0, 0.8)',
            'rgba(156, 39, 176, 0.8)',
            'rgba(244, 67, 54, 0.8)'
          ],
          borderColor: [
            'rgba(25, 118, 210, 1)',
            'rgba(76, 175, 80, 1)',
            'rgba(255, 152, 0, 1)',
            'rgba(156, 39, 176, 1)',
            'rgba(244, 67, 54, 1)'
          ],
          borderWidth: 1
        }
      ]
    };

    this.attendanceChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    };

    // Fee Chart
    this.feeChartData = {
      labels: ['Paid', 'Pending', 'Overdue'],
      datasets: [
        {
          data: [75, 20, 5],
          backgroundColor: [
            'rgba(76, 175, 80, 0.8)',
            'rgba(255, 152, 0, 0.8)',
            'rgba(244, 67, 54, 0.8)'
          ],
          borderColor: [
            'rgba(76, 175, 80, 1)',
            'rgba(255, 152, 0, 1)',
            'rgba(244, 67, 54, 1)'
          ],
          borderWidth: 1
        }
      ]
    };

    this.feeChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    };
  }

  generateReport(): void {
    const formData = this.reportForm.value;
    console.log('Generating report:', formData);
    // Implementation for report generation
  }

  downloadReport(): void {
    console.log('Downloading report...');
    // Implementation for report download
  }
}