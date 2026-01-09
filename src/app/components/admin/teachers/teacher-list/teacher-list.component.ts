import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/data-table/data-table.component';
import { MockDataService } from '../../../../services/mock-data.service';
import { Teacher } from '../../../../models/teacher.model';

@Component({
  selector: 'app-teacher-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    DataTableComponent
  ],
  templateUrl: './teacher-list.component.html',
  styleUrls: ['./teacher-list.component.scss']
})
export class TeacherListComponent {
  teachers: Teacher[] = [];
  loading = false;

  columns: TableColumn[] = [
    {
      columnDef: 'name',
      header: 'Name',
      cell: (element: Teacher) => `${element.firstName} ${element.lastName}`,
      sortable: true
    },
    {
      columnDef: 'email',
      header: 'Email',
      cell: (element: Teacher) => element.email,
      sortable: true
    },
    {
      columnDef: 'qualification',
      header: 'Qualification',
      cell: (element: Teacher) => element.qualification,
      sortable: true
    },
    {
      columnDef: 'experience',
      header: 'Experience',
      cell: (element: Teacher) => `${element.experience} years`,
      sortable: true
    },
    {
      columnDef: 'subjects',
      header: 'Subjects',
      cell: (element: Teacher) => element.subjects.join(', '),
      sortable: false
    },
    {
      columnDef: 'status',
      header: 'Status',
      cell: (element: Teacher) => element.status,
      sortable: true
    }
  ];

  actions: TableAction[] = [
    {
      icon: 'visibility',
      label: 'View',
      action: (element: Teacher) => this.viewTeacher(element),
      color: 'primary'
    },
    {
      icon: 'edit',
      label: 'Edit',
      action: (element: Teacher) => this.editTeacher(element),
      color: 'accent'
    },
    {
      icon: 'delete',
      label: 'Delete',
      action: (element: Teacher) => this.deleteTeacher(element),
      color: 'warn'
    }
  ];

  constructor(
    private mockDataService: MockDataService,
    private router: Router
  ) {
    this.loadTeachers();
  }

  private loadTeachers(): void {
    this.loading = true;
    this.teachers = this.mockDataService.getTeachers();
    this.loading = false;
  }

  addTeacher(): void {
    this.router.navigate(['/admin/teachers/add']);
  }

  viewTeacher(teacher: Teacher): void {
    console.log('View teacher:', teacher);
  }

  editTeacher(teacher: Teacher): void {
    this.router.navigate(['/admin/teachers/edit', teacher.id]);
  }

  deleteTeacher(teacher: Teacher): void {
    if (confirm(`Are you sure you want to delete ${teacher.firstName} ${teacher.lastName}?`)) {
      if (this.mockDataService.deleteTeacher(teacher.id)) {
        this.loadTeachers();
      }
    }
  }
}