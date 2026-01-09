import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MockDataService } from '../../../../../services/mock-data.service';

interface ClassView {
  id: string;
  name: string;
  code: string;
  description: string;
  capacity: number;
  teacherName: string;
  sectionsCount: number;
  studentsCount: number;
}

@Component({
  selector: 'app-class-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './class-list.component.html',
  styleUrls: ['./class-list.component.scss']
})
export class ClassListComponent {
  classes: ClassView[] = [];
  displayedColumns: string[] = ['name', 'code', 'teacher', 'sections', 'capacity', 'actions'];

  constructor(private mockDataService: MockDataService) {
    this.loadClasses();
  }

  private loadClasses(): void {
    const classes = this.mockDataService.getClasses();
    const students = this.mockDataService.getStudents();
    
    this.classes = classes.map(cls => {
      const teacher = this.mockDataService.getTeacherById(cls.teacherId);
      const classStudents = students.filter(s => s.classId === cls.id);
      
      return {
        id: cls.id,
        name: cls.name,
        code: cls.code,
        description: cls.description,
        capacity: cls.capacity,
        teacherName: teacher ? `${teacher.firstName} ${teacher.lastName}` : 'N/A',
        sectionsCount: cls.sections.length,
        studentsCount: classStudents.length
      };
    });
  }

  viewClass(classData: ClassView): void {
    console.log('View class:', classData);
  }

  editClass(classData: ClassView): void {
    console.log('Edit class:', classData);
  }

  deleteClass(classData: ClassView): void {
    if (confirm(`Are you sure you want to delete ${classData.name}?`)) {
      console.log('Delete class:', classData);
    }
  }
}