import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatProgressBarModule,
    StatCardComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class StudentDashboardComponent {
  studentData: any = {};
  attendanceStats: any = {};
  feeStatus: any = {};
  recentResults: any[] = [];
  upcomingAssignments: any[] = [];

  constructor(private mockDataService: MockDataService) {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    const currentUser = this.mockDataService.getCurrentUser();
    if (currentUser) {
      const student = this.mockDataService.getStudentById(currentUser.id);
      this.studentData = student;
    }

    getClassName(): string {
    if (this.student.classId) {
      const classes = this.mockDataService.getClasses();
      const cls = classes.find((c: any) => c.id === this.student.classId);
      return cls ? cls.name : 'N/A';
    }
    return 'N/A';
  }

  getSectionName(): string {
    if (this.student.sectionId && this.student.classId) {
      const classes = this.mockDataService.getClasses();
      const cls = classes.find((c: any) => c.id === this.student.classId);
      if (cls) {
        const section = cls.sections.find((s: any) => s.id === this.student.sectionId);
        return section ? section.name : 'N/A';
      }
    }
    return 'N/A';
  }
}
    // Load attendance stats
    const attendance = this.mockDataService.getAttendance({ studentId: currentUser?.id });
    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'present').length;
    this.attendanceStats = {
      totalDays,
      presentDays,
      percentage: totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0
    };

    // Load fee status
    const fees = this.mockDataService.getFees(currentUser?.id);
    this.feeStatus = {
      totalDue: fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0),
      totalPaid: fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0)
    };

    // Load recent results
    this.recentResults = [
      {
        exam: 'Mathematics Unit Test 1',
        marks: 45,
        totalMarks: 50,
        grade: 'A',
        percentage: 90
      },
      {
        exam: 'English Midterm',
        marks: 82,
        totalMarks: 100,
        grade: 'A-',
        percentage: 82
      }
    ];

    // Load upcoming assignments
    this.upcomingAssignments = [
      {
        subject: 'Mathematics',
        title: 'Algebra Problems Set 3',
        dueDate: new Date('2024-01-25'),
        description: 'Complete problems 1-20 from textbook'
      },
      {
        subject: 'Science',
        title: 'Physics Lab Report',
        dueDate: new Date('2024-01-28'),
        description: 'Submit lab report for pendulum experiment'
      }
    ];
  }
}