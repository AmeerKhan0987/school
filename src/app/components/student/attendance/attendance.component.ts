import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatProgressBarModule,
    BaseChartDirective
  ],
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.scss']
})
export class AttendanceComponent implements OnInit {
  student: any = {};
  attendanceStats: any = {};
  monthlyAttendance: any[] = [];
  attendanceChartData!: ChartConfiguration<'line'>['data'];
  attendanceChartOptions!: ChartOptions<'line'>;

  constructor(private mockDataService: MockDataService) {}

  ngOnInit(): void {
    const currentUser = this.mockDataService.getCurrentUser();
    if (currentUser) {
      this.student = this.mockDataService.getStudentById(currentUser.id);
      this.loadAttendanceData();
    }
  }

  private loadAttendanceData(): void {
    const attendance = this.mockDataService.getAttendance({ studentId: this.student.id });
    
    // Calculate statistics
    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'present').length;
    const absentDays = attendance.filter(a => a.status === 'absent').length;
    const lateDays = attendance.filter(a => a.status === 'late').length;
    
    this.attendanceStats = {
      totalDays,
      presentDays,
      absentDays,
      lateDays,
      attendancePercentage: totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0
    };

    // Generate monthly data for chart
    this.monthlyAttendance = this.generateMonthlyData();
    this.setupChart();
  }

  private generateMonthlyData(): any[] {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map(month => ({
      month,
      present: Math.floor(Math.random() * 25) + 20,
      absent: Math.floor(Math.random() * 5) + 1
    }));
  }

  private setupChart(): void {
    this.attendanceChartData = {
      labels: this.monthlyAttendance.map(m => m.month),
      datasets: [
        {
          label: 'Present Days',
          data: this.monthlyAttendance.map(m => m.present),
          borderColor: '#4caf50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          tension: 0.4
        },
        {
          label: 'Absent Days',
          data: this.monthlyAttendance.map(m => m.absent),
          borderColor: '#f44336',
          backgroundColor: 'rgba(244, 67, 54, 0.1)',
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
          max: 30
        }
      }
    };
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'present': return '#4caf50';
      case 'absent': return '#f44336';
      case 'late': return '#ff9800';
      default: return '#9e9e9e';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'present': return 'check_circle';
      case 'absent': return 'cancel';
      case 'late': return 'schedule';
      default: return 'help_outline';
    }
  }
}