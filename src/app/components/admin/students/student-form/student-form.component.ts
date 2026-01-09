import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MockDataService } from '../../../../../services/mock-data.service';
import { Student, StudentCreate } from '../../../../../models/student.model';
import { Class } from '../../../../../models/class.model';

@Component({
  selector: 'app-student-form',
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
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  studentForm: FormGroup;
  isEditMode = false;
  studentId: string | null = null;
  classes: Class[] = [];
  sections: any[] = [];
  loading = false;

  constructor(
    private fb: FormBuilder,
    private mockDataService: MockDataService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.studentForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      address: ['', Validators.required],
      classId: ['', Validators.required],
      sectionId: ['', Validators.required],
      parentName: ['', [Validators.required, Validators.minLength(2)]],
      parentPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      parentEmail: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.loadClasses();
    
    this.route.paramMap.subscribe(params => {
      this.studentId = params.get('id');
      if (this.studentId) {
        this.isEditMode = true;
        this.loadStudentData();
      }
    });

    // Listen for class changes to update sections
    this.studentForm.get('classId')?.valueChanges.subscribe(classId => {
      this.onClassChange(classId);
    });
  }

  private loadClasses(): void {
    this.classes = this.mockDataService.getClasses();
  }

  private loadStudentData(): void {
    if (this.studentId) {
      const student = this.mockDataService.getStudentById(this.studentId);
      if (student) {
        this.studentForm.patchValue({
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          phone: student.phone,
          dateOfBirth: student.dateOfBirth,
          gender: student.gender,
          address: student.address,
          classId: student.classId,
          sectionId: student.sectionId,
          parentName: student.parentName,
          parentPhone: student.parentPhone,
          parentEmail: student.parentEmail
        });
        
        // Load sections for the selected class
        this.onClassChange(student.classId);
      }
    }
  }

  onClassChange(classId: string): void {
    const selectedClass = this.classes.find(c => c.id === classId);
    this.sections = selectedClass ? selectedClass.sections : [];
    
    // Reset section selection
    this.studentForm.get('sectionId')?.setValue('');
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      this.loading = true;
      
      const formData = this.studentForm.value;
      const studentData = {
        ...formData,
        dateOfBirth: new Date(formData.dateOfBirth)
      };

      if (this.isEditMode && this.studentId) {
        // Update existing student
        this.mockDataService.updateStudent(this.studentId, studentData);
      } else {
        // Add new student
        this.mockDataService.addStudent(studentData);
      }

      this.loading = false;
      this.router.navigate(['/admin/students']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/students']);
  }
}