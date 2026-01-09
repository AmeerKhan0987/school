import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    NgChartsModule,
    StatCardComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class AdminDashboardComponent {
  stats = {
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalRevenue: 0,
    pendingFees: 0,
    attendanceRate: 0
  };

  recentAnnouncements: any[] = [];
  attendanceChartData!: ChartConfiguration<'line'>['data'];
  attendanceChartOptions!: ChartOptions<'line'>;

  constructor(private mockDataService: MockDataService) {
    this.loadDashboardData();
    this.setupCharts();
  }

  private loadDashboardData(): void {
    // Load students
    const students = this.mockDataService.getStudents();
    this.stats.totalStudents = students.length;

    // Load teachers
    const teachers = this.mockDataService.getTeachers();
    this.stats.totalTeachers = teachers.length;

    // Load classes
    const classes = this.mockDataService.getClasses();
    this.stats.totalClasses = classes.length;

    // Load fees data
    const fees = this.mockDataService.getFees();
    this.stats.totalRevenue = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
    this.stats.pendingFees = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);

    // Load attendance data
    const attendance = this.mockDataService.getAttendance();
    const presentDays = attendance.filter(a => a.status === 'present').length;
    const totalDays = attendance.length;
    this.stats.attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

    // Load recent announcements
    this.recentAnnouncements = this.mockDataService.getAnnouncements().slice(0, 5);
  }

  private setupCharts(): void {
    // Attendance Chart
    this.attendanceChartData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Attendance Rate',
          data: [95, 92, 88, 94, 91, 93],
          borderColor: '#1976d2',
          backgroundColor: 'rgba(25, 118, 210, 0.1)',
          tension: 0.4
        }
      ]
    };

    this.attendanceChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    };
  }
}