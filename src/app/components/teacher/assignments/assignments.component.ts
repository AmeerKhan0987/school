import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MockDataService } from '../../../../services/mock-data.service';
import { AssignmentDialogComponent } from './assignment-dialog.component';

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  className: string;
  dueDate: Date;
  totalStudents: number;
  submittedCount: number;
  status: 'active' | 'closed';
}

@Component({
  selector: 'app-assignments',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule
  ],
  templateUrl: './assignments.component.html',
  styleUrls: ['./assignments.component.scss']
})
export class AssignmentsComponent {
  assignments: Assignment[] = [];
  displayedColumns: string[] = ['title', 'subject', 'class', 'dueDate', 'submissions', 'status', 'actions'];
  classes: any[] = [];
  subjects: string[] = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology', 'Computer Science'];

  constructor(
    private fb: FormBuilder,
    private mockDataService: MockDataService,
    private dialog: MatDialog
  ) {
    this.loadAssignments();
    this.loadClasses();
  }

  private loadAssignments(): void {
    // Mock assignments data
    this.assignments = [
      {
        id: '1',
        title: 'Algebra Problems Set 3',
        description: 'Complete problems 1-20 from textbook chapter 5',
        subject: 'Mathematics',
        className: 'Class 10A',
        dueDate: new Date('2024-01-25'),
        totalStudents: 25,
        submittedCount: 18,
        status: 'active'
      },
      {
        id: '2',
        title: 'Physics Lab Report',
        description: 'Submit lab report for pendulum experiment',
        subject: 'Science',
        className: 'Class 10B',
        dueDate: new Date('2024-01-28'),
        totalStudents: 30,
        submittedCount: 12,
        status: 'active'
      },
      {
        id: '3',
        title: 'English Essay Writing',
        description: 'Write an essay on "My Future Goals" (500 words)',
        subject: 'English',
        className: 'Class 9A',
        dueDate: new Date('2024-01-30'),
        totalStudents: 28,
        submittedCount: 25,
        status: 'active'
      }
    ];
  }

  private loadClasses(): void {
    this.classes = this.mockDataService.getClasses();
  }

  addAssignment(): void {
    const dialogRef = this.dialog.open(AssignmentDialogComponent, {
      width: '600px',
      data: { classes: this.classes, subjects: this.subjects }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const newAssignment: Assignment = {
          id: Date.now().toString(),
          ...result,
          totalStudents: 25,
          submittedCount: 0,
          status: 'active'
        };
        this.assignments.push(newAssignment);
      }
    });
  }

  viewSubmissions(assignment: Assignment): void {
    console.log('View submissions for:', assignment);
  }

  editAssignment(assignment: Assignment): void {
    const dialogRef = this.dialog.open(AssignmentDialogComponent, {
      width: '600px',
      data: { assignment, classes: this.classes, subjects: this.subjects }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const index = this.assignments.findIndex(a => a.id === assignment.id);
        if (index !== -1) {
          this.assignments[index] = { ...this.assignments[index], ...result };
        }
      }
    });
  }

  deleteAssignment(assignment: Assignment): void {
    if (confirm(`Are you sure you want to delete "${assignment.title}"?`)) {
      this.assignments = this.assignments.filter(a => a.id !== assignment.id);
    }
  }

  closeAssignment(assignment: Assignment): void {
    if (confirm(`Close assignment "${assignment.title}"? Students will no longer be able to submit.`)) {
      assignment.status = 'closed';
    }
  }

  getSubmissionPercentage(assignment: Assignment): number {
    return Math.round((assignment.submittedCount / assignment.totalStudents) * 100);
  }
}