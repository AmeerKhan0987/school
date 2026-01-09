import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MockDataService } from '../../../services/mock-data.service';
import { AssignmentSubmissionDialogComponent } from './assignment-submission-dialog.component';
import { AssignmentDetailsDialogComponent } from './assignment-details-dialog.component';

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  assignedDate: Date;
  dueDate: Date;
  status: 'pending' | 'submitted' | 'graded';
  marks?: number;
  totalMarks?: number;
  teacherFeedback?: string;
  submittedDate?: Date;
  submittedFile?: string;
}

@Component({
  selector: 'app-assignments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTableModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './assignments.component.html',
  styleUrls: ['./assignments.component.scss']
})
export class AssignmentsComponent implements OnInit {
  student: any = {};
  assignments: Assignment[] = [];
  displayedColumns: string[] = ['title', 'subject', 'assignedDate', 'dueDate', 'status', 'marks', 'actions'];
  upcomingAssignments: Assignment[] = [];
  submittedAssignments: Assignment[] = [];
  gradedAssignments: Assignment[] = [];

  constructor(
    private mockDataService: MockDataService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const currentUser = this.mockDataService.getCurrentUser();
    if (currentUser) {
      this.student = this.mockDataService.getStudentById(currentUser.id);
      this.loadAssignments();
    }
  }

  private loadAssignments(): void {
    // Mock assignments data for student
    this.assignments = [
      {
        id: '1',
        title: 'Algebra Problems Set 3',
        description: 'Complete problems 1-20 from textbook chapter 5',
        subject: 'Mathematics',
        assignedDate: new Date('2024-01-15'),
        dueDate: new Date('2024-01-25'),
        status: 'pending',
        totalMarks: 50
      },
      {
        id: '2',
        title: 'Physics Lab Report',
        description: 'Submit lab report for pendulum experiment',
        subject: 'Science',
        assignedDate: new Date('2024-01-18'),
        dueDate: new Date('2024-01-28'),
        status: 'submitted',
        submittedDate: new Date('2024-01-26'),
        totalMarks: 30
      },
      {
        id: '3',
        title: 'English Essay Writing',
        description: 'Write an essay on "My Future Goals" (500 words)',
        subject: 'English',
        assignedDate: new Date('2024-01-20'),
        dueDate: new Date('2024-01-30'),
        status: 'graded',
        submittedDate: new Date('2024-01-29'),
        marks: 42,
        totalMarks: 50,
        teacherFeedback: 'Well written essay with good structure and clear thoughts.'
      },
      {
        id: '4',
        title: 'History Research Project',
        description: 'Research and present on World War II causes',
        subject: 'History',
        assignedDate: new Date('2024-01-22'),
        dueDate: new Date('2024-02-05'),
        status: 'pending',
        totalMarks: 100
      }
    ];

    this.categorizeAssignments();
  }

  private categorizeAssignments(): void {
    this.upcomingAssignments = this.assignments.filter(a => a.status === 'pending');
    this.submittedAssignments = this.assignments.filter(a => a.status === 'submitted');
    this.gradedAssignments = this.assignments.filter(a => a.status === 'graded');
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'accent';
      case 'submitted': return 'primary';
      case 'graded': return 'success';
      default: return 'default';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'pending': return 'schedule';
      case 'submitted': return 'check_circle';
      case 'graded': return 'grade';
      default: return 'help_outline';
    }
  }

  getDaysUntilDue(dueDate: Date): number {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  isOverdue(dueDate: Date): boolean {
    return this.getDaysUntilDue(dueDate) < 0;
  }

  submitAssignment(assignment: Assignment): void {
    const dialogRef = this.dialog.open(AssignmentSubmissionDialogComponent, {
      width: '600px',
      data: { assignment }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Update assignment status
        const index = this.assignments.findIndex(a => a.id === assignment.id);
        if (index !== -1) {
          this.assignments[index] = {
            ...this.assignments[index],
            status: 'submitted',
            submittedDate: new Date(),
            submittedFile: result.fileName
          };
          this.categorizeAssignments();
        }
      }
    });
  }

  viewSubmissionDetails(assignment: Assignment): void {
    this.dialog.open(AssignmentDetailsDialogComponent, {
      width: '600px',
      data: { assignment }
    });
  }

  getGradePercentage(marks: number, totalMarks: number): number {
    return totalMarks > 0 ? Math.round((marks / totalMarks) * 100) : 0;
  }

  getGradeFromPercentage(percentage: number): string {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  }
}