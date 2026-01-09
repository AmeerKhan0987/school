import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MockDataService } from '../../../../services/mock-data.service';

interface Result {
  examName: string;
  subject: string;
  marksObtained: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  status: 'pass' | 'fail';
}

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule
  ],
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss']
})
export class ResultsComponent implements OnInit {
  student: any = {};
  results: Result[] = [];
  displayedColumns: string[] = ['exam', 'subject', 'marks', 'percentage', 'grade', 'status'];

  constructor(private mockDataService: MockDataService) {}

  ngOnInit(): void {
    const currentUser = this.mockDataService.getCurrentUser();
    if (currentUser) {
      this.student = this.mockDataService.getStudentById(currentUser.id);
      this.loadResults();
    }
  }

  private loadResults(): void {
    const examResults = this.mockDataService.getExamResults(this.student.id);
    
    this.results = [
      {
        examName: 'Mathematics Unit Test 1',
        subject: 'Mathematics',
        marksObtained: 45,
        totalMarks: 50,
        percentage: 90,
        grade: 'A',
        status: 'pass'
      },
      {
        examName: 'Science Midterm',
        subject: 'Science',
        marksObtained: 82,
        totalMarks: 100,
        percentage: 82,
        grade: 'A-',
        status: 'pass'
      },
      {
        examName: 'English Final',
        subject: 'English',
        marksObtained: 78,
        totalMarks: 100,
        percentage: 78,
        grade: 'B+',
        status: 'pass'
      }
    ];
  }

  getGradeColor(grade: string): string {
    if (grade.includes('A')) return 'primary';
    if (grade.includes('B')) return 'accent';
    if (grade.includes('C')) return 'warn';
    return 'default';
  }

  getStatusIcon(status: string): string {
    return status === 'pass' ? 'check_circle' : 'cancel';
  }

  getStatusColor(status: string): string {
    return status === 'pass' ? '#4caf50' : '#f44336';
  }
}