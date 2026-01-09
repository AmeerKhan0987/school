import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-marks',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule
  ],
  templateUrl: './marks.component.html',
  styleUrls: ['./marks.component.scss']
})
export class MarksComponent {
  marksForm: FormGroup;
  classes: any[] = [];
  sections: any[] = [];
  subjects: any[] = [];
  students: any[] = [];
  exams: any[] = [];
  displayedColumns: string[] = ['rollNumber', 'name', 'marks', 'grade'];
  marksData: any = {};

  constructor(
    private fb: FormBuilder,
    private mockDataService: MockDataService
  ) {
    this.marksForm = this.fb.group({
      classId: [''],
      sectionId: [''],
      subjectId: [''],
      examId: ['']
    });

    this.loadClasses();
  }

  private loadClasses(): void {
    this.classes = this.mockDataService.getClasses();
  }

  onClassChange(classId: string): void {
    const selectedClass = this.classes.find(c => c.id === classId);
    this.sections = selectedClass ? selectedClass.sections : [];
    this.subjects = selectedClass ? this.getSubjectsForClass(classId) : [];
    this.marksForm.get('sectionId')?.setValue('');
    this.marksForm.get('subjectId')?.setValue('');
  }

  private getSubjectsForClass(classId: string): any[] {
    // Mock subjects - in real app, this would come from service
    return [
      { id: '1', name: 'Mathematics' },
      { id: '2', name: 'Science' },
      { id: '3', name: 'English' },
      { id: '4', name: 'History' }
    ];
  }

  loadStudents(): void {
    const formData = this.marksForm.value;
    if (formData.classId && formData.sectionId) {
      this.students = this.mockDataService.getStudents().filter(
        s => s.classId === formData.classId && s.sectionId === formData.sectionId
      );
      
      // Initialize marks data
      this.marksData = {};
      this.students.forEach(student => {
        this.marksData[student.id] = {
          marks: 0,
          grade: 'F'
        };
      });
    }
  }

  calculateGrade(marks: number): string {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 50) return 'D';
    return 'F';
  }

  onMarksChange(studentId: string, marks: number): void {
    this.marksData[studentId].marks = marks;
    this.marksData[studentId].grade = this.calculateGrade(marks);
  }

  saveMarks(): void {
    const formData = this.marksForm.value;
    console.log('Saving marks:', { formData, marksData: this.marksData });
    alert('Marks saved successfully!');
  }
}