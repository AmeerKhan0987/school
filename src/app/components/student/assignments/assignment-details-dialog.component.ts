import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-assignment-details-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule
  ],
  templateUrl: './assignment-details-dialog.component.html',
  styleUrls: ['./assignment-details-dialog.component.scss']
})
export class AssignmentDetailsDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<AssignmentDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  getPercentage(): number {
    const assignment = this.data.assignment;
    return assignment.totalMarks > 0 ? Math.round((assignment.marks / assignment.totalMarks) * 100) : 0;
  }

  getGrade(): string {
    const percentage = this.getPercentage();
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  }

  onClose(): void {
    this.dialogRef.close();
  }
}