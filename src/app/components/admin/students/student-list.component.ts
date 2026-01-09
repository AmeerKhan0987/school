import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { DataTableComponent, TableColumn, TableAction } from '../../shared/data-table/data-table.component';
import { MockDataService } from '../../../services/mock-data.service';
import { Student } from '../../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    DataTableComponent
  ],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent {
  students: Student[] = [];
  loading = false;

  columns: TableColumn[] = [
    {
      columnDef: 'rollNumber',
      header: 'Roll No',
      cell: (element: Student) => element.rollNumber,
      sortable: true
    },
    {
      columnDef: 'name',
      header: 'Name',
      cell: (element: Student) => `${element.firstName} ${element.lastName}`,
      sortable: true
    },
    {
      columnDef: 'email',
      header: 'Email',
      cell: (element: Student) => element.email,
      sortable: true
    },
    {
      columnDef: 'class',
      header: 'Class',
      cell: (element: Student) => this.getClassName(element.classId),
      sortable: true
    },
    {
      columnDef: 'section',
      header: 'Section',
      cell: (element: Student) => this.getSectionName(element.sectionId),
      sortable: true
    },
    {
      columnDef: 'parentName',
      header: 'Parent Name',
      cell: (element: Student) => element.parentName,
      sortable: true
    },
    {
      columnDef: 'status',
      header: 'Status',
      cell: (element: Student) => element.status,
      sortable: true
    }
  ];

  actions: TableAction[] = [
    {
      icon: 'visibility',
      label: 'View',
      action: (element: Student) => this.viewStudent(element),
      color: 'primary'
    },
    {
      icon: 'edit',
      label: 'Edit',
      action: (element: Student) => this.editStudent(element),
      color: 'accent'
    },
    {
      icon: 'delete',
      label: 'Delete',
      action: (element: Student) => this.deleteStudent(element),
      color: 'warn'
    }
  ];

  constructor(
    private mockDataService: MockDataService,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.loadStudents();
  }

  private loadStudents(): void {
    this.loading = true;
    this.students = this.mockDataService.getStudents();
    this.loading = false;
  }

  private getClassName(classId: string): string {
    const classes = this.mockDataService.getClasses();
    const cls = classes.find(c => c.id === classId);
    return cls ? cls.name : 'N/A';
  }

  private getSectionName(sectionId: string): string {
    const classes = this.mockDataService.getClasses();
    for (const cls of classes) {
      const section = cls.sections.find(s => s.id === sectionId);
      if (section) {
        return section.name;
      }
    }
    return 'N/A';
  }

  addStudent(): void {
    this.router.navigate(['/admin/students/add']);
  }

  viewStudent(student: Student): void {
    // Implement view logic
    console.log('View student:', student);
  }

  editStudent(student: Student): void {
    this.router.navigate(['/admin/students/edit', student.id]);
  }

  deleteStudent(student: Student): void {
    if (confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}?`)) {
      if (this.mockDataService.deleteStudent(student.id)) {
        this.loadStudents();
      }
    }
  }
}
