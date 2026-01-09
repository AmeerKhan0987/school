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
import { MockDataService } from '../../../../services/mock-data.service';
import { Teacher, TeacherCreate } from '../../../../models/teacher.model';

@Component({
  selector: 'app-teacher-form',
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
  templateUrl: './teacher-form.component.html',
  styleUrls: ['./teacher-form.component.scss']
})
export class TeacherFormComponent implements OnInit {
  teacherForm: FormGroup;
  isEditMode = false;
  teacherId: string | null = null;
  loading = false;
  subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology', 'Computer Science'];
  classes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private mockDataService: MockDataService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.teacherForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      address: ['', Validators.required],
      qualification: ['', Validators.required],
      experience: ['', [Validators.required, Validators.min(0)]],
      subjects: [[], Validators.required],
      classes: [[], Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadClasses();
    
    this.route.paramMap.subscribe(params => {
      this.teacherId = params.get('id');
      if (this.teacherId) {
        this.isEditMode = true;
        this.loadTeacherData();
      }
    });
  }

  private loadClasses(): void {
    this.classes = this.mockDataService.getClasses();
  }

  private loadTeacherData(): void {
    if (this.teacherId) {
      const teacher = this.mockDataService.getTeacherById(this.teacherId);
      if (teacher) {
        this.teacherForm.patchValue({
          firstName: teacher.firstName,
          lastName: teacher.lastName,
          email: teacher.email,
          phone: teacher.phone,
          dateOfBirth: teacher.dateOfBirth,
          gender: teacher.gender,
          address: teacher.address,
          qualification: teacher.qualification,
          experience: teacher.experience,
          subjects: teacher.subjects,
          classes: teacher.classes
        });
      }
    }
  }

  onSubmit(): void {
    if (this.teacherForm.valid) {
      this.loading = true;
      
      const formData = this.teacherForm.value;
      const teacherData = {
        ...formData,
        dateOfBirth: new Date(formData.dateOfBirth)
      };

      if (this.isEditMode && this.teacherId) {
        this.mockDataService.updateTeacher(this.teacherId, teacherData);
      } else {
        this.mockDataService.addTeacher(teacherData);
      }

      this.loading = false;
      this.router.navigate(['/admin/teachers']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/teachers']);
  }
}