import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
    loadComponent: () => import('./components/admin/dashboard/dashboard.component').then(m => m.AdminDashboardComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/admin/dashboard/dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'students',
        loadComponent: () => import('./components/admin/students/student-list/student-list.component').then(m => m.StudentListComponent)
      },
      {
        path: 'students/add',
        loadComponent: () => import('./components/admin/students/student-form/student-form.component').then(m => m.StudentFormComponent)
      },
      {
        path: 'students/edit/:id',
        loadComponent: () => import('./components/admin/students/student-form/student-form.component').then(m => m.StudentFormComponent)
      },
      {
        path: 'teachers',
        loadComponent: () => import('./components/admin/teachers/teacher-list/teacher-list.component').then(m => m.TeacherListComponent)
      },
      {
        path: 'teachers/add',
        loadComponent: () => import('./components/admin/teachers/teacher-form/teacher-form.component').then(m => m.TeacherFormComponent)
      },
      {
        path: 'teachers/edit/:id',
        loadComponent: () => import('./components/admin/teachers/teacher-form/teacher-form.component').then(m => m.TeacherFormComponent)
      },
      {
        path: 'classes',
        loadComponent: () => import('./components/admin/classes/class-list/class-list.component').then(m => m.ClassListComponent)
      },
      {
        path: 'announcements',
        loadComponent: () => import('./components/admin/announcements/announcement-list/announcement-list.component').then(m => m.AnnouncementListComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./components/admin/reports/reports.component').then(m => m.ReportsComponent)
      }
    ]
  },
  {
    path: 'teacher',
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'teacher' },
    loadComponent: () => import('./components/teacher/dashboard/dashboard.component').then(m => m.TeacherDashboardComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/teacher/dashboard/dashboard.component').then(m => m.TeacherDashboardComponent)
      },
      {
        path: 'attendance',
        loadComponent: () => import('./components/teacher/attendance/attendance.component').then(m => m.AttendanceComponent)
      },
      {
        path: 'marks',
        loadComponent: () => import('./components/teacher/marks/marks.component').then(m => m.MarksComponent)
      },
      {
        path: 'assignments',
        loadComponent: () => import('./components/teacher/assignments/assignments.component').then(m => m.AssignmentsComponent)
      }
    ]
  },
  {
    path: 'student',
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'student' },
    loadComponent: () => import('./components/student/dashboard/dashboard.component').then(m => m.StudentDashboardComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/student/dashboard/dashboard.component').then(m => m.StudentDashboardComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./components/student/profile/profile.component').then(m => m.ProfileComponent)
      },
      {
        path: 'attendance',
        loadComponent: () => import('./components/student/attendance/attendance.component').then(m => m.AttendanceComponent)
      },
      {
        path: 'results',
        loadComponent: () => import('./components/student/results/results.component').then(m => m.ResultsComponent)
      },
      {
        path: 'timetable',
        loadComponent: () => import('./components/student/timetable/timetable.component').then(m => m.TimetableComponent)
      },
      {
        path: 'assignments',
        loadComponent: () => import('./components/student/assignments/assignments.component').then(m => m.AssignmentsComponent)
      },
      {
        path: 'fees',
        loadComponent: () => import('./components/student/fees/fees.component').then(m => m.FeesComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];