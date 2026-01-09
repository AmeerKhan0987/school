import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    StatCardComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class TeacherDashboardComponent {
  teacherData: any = {};
  todayClasses: any[] = [];
  recentAnnouncements: any[] = [];

  constructor(private mockDataService: MockDataService) {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    const currentUser = this.mockDataService.getCurrentUser();
    if (currentUser) {
      const teacher = this.mockDataService.getTeacherById(currentUser.id);
      this.teacherData = teacher;
    }

    // Load today's timetable (mock data)
    this.todayClasses = [
      {
        time: '09:00 - 10:00',
        subject: 'Mathematics',
        class: 'Class 10A',
        room: 'Room 101'
      },
      {
        time: '10:00 - 11:00',
        subject: 'Algebra',
        class: 'Class 10B',
        room: 'Room 102'
      },
      {
        time: '11:30 - 12:30',
        subject: 'Mathematics',
        class: 'Class 9A',
        room: 'Room 103'
      }
    ];

    // Load recent announcements
    this.recentAnnouncements = this.mockDataService.getAnnouncements().slice(0, 3);
  }
}
