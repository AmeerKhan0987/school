import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  student: any = {};
  currentUser: any = {};

  constructor(private mockDataService: MockDataService) {}

  ngOnInit(): void {
    this.currentUser = this.mockDataService.getCurrentUser();
    if (this.currentUser) {
      this.student = this.mockDataService.getStudentById(this.currentUser.id);
    }
  }

  getClassName(): string {
    if (this.student.classId) {
      const classes = this.mockDataService.getClasses();
      const cls = classes.find(c => c.id === this.student.classId);
      return cls ? cls.name : 'N/A';
    }
    return 'N/A';
  }

  getSectionName(): string {
    if (this.student.sectionId && this.student.classId) {
      const classes = this.mockDataService.getClasses();
      const cls = classes.find(c => c.id === this.student.classId);
      if (cls) {
        const section = cls.sections.find(s => s.id === this.student.sectionId);
        return section ? section.name : 'N/A';
      }
    }
    return 'N/A';
  }
}