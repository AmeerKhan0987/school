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
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MockDataService } from '../../../services/mock-data.service';
import { Student } from '../../../models/student.model';

@Component({
  selector: 'app-attendance',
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
    MatTableModule,
    MatCheckboxModule
  ],
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.scss']
})
export class AttendanceComponent {
  attendanceForm: FormGroup;
  classes: any[] = [];
  sections: any[] = [];
  students: Student[] = [];
  attendanceData: any = {};
  displayedColumns: string[] = ['rollNumber', 'name', 'present'];
  selectedDate = new Date();

  constructor(
    private fb: FormBuilder,
    private mockDataService: MockDataService
  ) {
    this.attendanceForm = this.fb.group({
      classId: [''],
      sectionId: [''],
      date: [this.selectedDate]
    });

    this.loadClasses();
  }

  private loadClasses(): void {
    this.classes = this.mockDataService.getClasses();
  }

  onClassChange(classId: string): void {
    const selectedClass = this.classes.find(c => c.id === classId);
    this.sections = selectedClass ? selectedClass.sections : [];
    this.attendanceForm.get('sectionId')?.setValue('');
  }

  loadStudents(): void {
    const formData = this.attendanceForm.value;
    if (formData.classId && formData.sectionId) {
      this.students = this.mockDataService.getStudents().filter(
        s => s.classId === formData.classId && s.sectionId === formData.sectionId
      );
      
      // Load existing attendance for the date
      const existingAttendance = this.mockDataService.getAttendance({
        classId: formData.classId,
        sectionId: formData.sectionId,
        date: formData.date
      });

      // Initialize attendance data
      this.attendanceData = {};
      this.students.forEach(student => {
        const existing = existingAttendance.find(a => a.studentId === student.id);
        this.attendanceData[student.id] = existing ? existing.status === 'present' : true;
      });
    }
  }

  markAllPresent(): void {
    this.students.forEach(student => {
      this.attendanceData[student.id] = true;
    });
  }

  markAllAbsent(): void {
    this.students.forEach(student => {
      this.attendanceData[student.id] = false;
    });
  }

  saveAttendance(): void {
    const formData = this.attendanceForm.value;
    const currentUser = this.mockDataService.getCurrentUser();

    this.students.forEach(student => {
      const isPresent = this.attendanceData[student.id];
      this.mockDataService.markAttendance({
        studentId: student.id,
        classId: formData.classId,
        sectionId: formData.sectionId,
        date: formData.date,
        status: isPresent ? 'present' : 'absent',
        markedBy: currentUser?.id || '1'
      });
    });

    alert('Attendance saved successfully!');
  }
}