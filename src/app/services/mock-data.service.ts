import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';
import { Teacher } from '../models/teacher.model';
import { Class, Section, Subject } from '../models/class.model';
import { Attendance } from '../models/attendance.model';
import { Exam, ExamResult } from '../models/exam.model';
import { Fee } from '../models/fee.model';
import { StudentCreate } from '../models/student.model';
import { TeacherCreate } from '../models/teacher.model';


@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private readonly STORAGE_KEYS = {
    STUDENTS: 'erp_students',
    TEACHERS: 'erp_teachers',
    CLASSES: 'erp_classes',
    ATTENDANCE: 'erp_attendance',
    EXAMS: 'erp_exams',
    RESULTS: 'erp_results',
    FEES: 'erp_fees',
    ANNOUNCEMENTS: 'erp_announcements',
    USERS: 'erp_users'
  };

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    if (!localStorage.getItem(this.STORAGE_KEYS.STUDENTS)) {
      this.initializeStudents();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.TEACHERS)) {
      this.initializeTeachers();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.CLASSES)) {
      this.initializeClasses();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.ATTENDANCE)) {
      this.initializeAttendance();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.EXAMS)) {
      this.initializeExams();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.RESULTS)) {
      this.initializeResults();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.FEES)) {
      this.initializeFees();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.ANNOUNCEMENTS)) {
      this.initializeAnnouncements();
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.USERS)) {
      this.initializeUsers();
    }
  }

  private initializeStudents(): void {
    const students: Student[] = [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@school.com',
        phone: '1234567890',
        dateOfBirth: new Date('2010-05-15'),
        gender: 'male',
        address: '123 Main St, City',
        classId: '1',
        sectionId: '1',
        rollNumber: '101',
        admissionDate: new Date('2022-06-01'),
        parentName: 'Michael Doe',
        parentPhone: '0987654321',
        parentEmail: 'michael.doe@email.com',
        status: 'active'
      },
      {
        id: '2',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@school.com',
        phone: '2345678901',
        dateOfBirth: new Date('2010-08-20'),
        gender: 'female',
        address: '456 Oak Ave, City',
        classId: '1',
        sectionId: '1',
        rollNumber: '102',
        admissionDate: new Date('2022-06-01'),
        parentName: 'Sarah Smith',
        parentPhone: '1876543210',
        parentEmail: 'sarah.smith@email.com',
        status: 'active'
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }

  private initializeTeachers(): void {
    const teachers: Teacher[] = [
      {
        id: '1',
        firstName: 'Robert',
        lastName: 'Johnson',
        email: 'robert.johnson@school.com',
        phone: '3456789012',
        dateOfBirth: new Date('1985-03-10'),
        gender: 'male',
        address: '789 Pine St, City',
        qualification: 'M.Sc Mathematics',
        experience: 10,
        joiningDate: new Date('2020-01-15'),
        subjects: ['Mathematics', 'Algebra'],
        classes: ['1', '2'],
        status: 'active'
      },
      {
        id: '2',
        firstName: 'Emily',
        lastName: 'Davis',
        email: 'emily.davis@school.com',
        phone: '4567890123',
        dateOfBirth: new Date('1988-07-25'),
        gender: 'female',
        address: '321 Elm St, City',
        qualification: 'M.A English',
        experience: 8,
        joiningDate: new Date('2021-03-01'),
        subjects: ['English', 'Literature'],
        classes: ['1', '2'],
        status: 'active'
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
  }

  private initializeClasses(): void {
    const classes: Class[] = [
      {
        id: '1',
        name: 'Class 10',
        code: 'CLS10',
        description: 'Tenth Grade',
        capacity: 40,
        teacherId: '1',
        sections: [
          {
            id: '1',
            name: 'Section A',
            classId: '1',
            capacity: 20,
            teacherId: '1'
          },
          {
            id: '2',
            name: 'Section B',
            classId: '1',
            capacity: 20,
            teacherId: '2'
          }
        ]
      },
      {
        id: '2',
        name: 'Class 9',
        code: 'CLS9',
        description: 'Ninth Grade',
        capacity: 40,
        teacherId: '2',
        sections: [
          {
            id: '3',
            name: 'Section A',
            classId: '2',
            capacity: 20,
            teacherId: '2'
          }
        ]
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.CLASSES, JSON.stringify(classes));
  }

  private initializeAttendance(): void {
    const attendance: Attendance[] = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      ['1', '2'].forEach(studentId => {
        attendance.push({
          id: `att_${i}_${studentId}`,
          studentId: studentId,
          classId: '1',
          sectionId: '1',
          date: date,
          status: Math.random() > 0.1 ? 'present' : 'absent',
          markedBy: '1'
        });
      });
    }
    localStorage.setItem(this.STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
  }

  private initializeExams(): void {
    const exams: Exam[] = [
      {
        id: '1',
        name: 'Mathematics Unit Test 1',
        type: 'unit',
        classId: '1',
        sectionId: '1',
        subjectId: '1',
        totalMarks: 50,
        passingMarks: 20,
        examDate: new Date('2024-01-15'),
        duration: 60
      },
      {
        id: '2',
        name: 'English Midterm Exam',
        type: 'midterm',
        classId: '1',
        sectionId: '1',
        subjectId: '2',
        totalMarks: 100,
        passingMarks: 40,
        examDate: new Date('2024-02-15'),
        duration: 120
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.EXAMS, JSON.stringify(exams));
  }

  private initializeResults(): void {
    const results: ExamResult[] = [
      {
        id: '1',
        examId: '1',
        studentId: '1',
        marksObtained: 45,
        grade: 'A',
        percentage: 90,
        status: 'pass'
      },
      {
        id: '2',
        examId: '1',
        studentId: '2',
        marksObtained: 42,
        grade: 'A-',
        percentage: 84,
        status: 'pass'
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.RESULTS, JSON.stringify(results));
  }

  private initializeFees(): void {
    const fees: Fee[] = [
      {
        id: '1',
        studentId: '1',
        classId: '1',
        feeType: 'tuition',
        amount: 5000,
        dueDate: new Date('2024-01-31'),
        paidDate: new Date('2024-01-15'),
        status: 'paid',
        paymentMethod: 'cash',
        transactionId: 'TXN001'
      },
      {
        id: '2',
        studentId: '2',
        classId: '1',
        feeType: 'tuition',
        amount: 5000,
        dueDate: new Date('2024-01-31'),
        status: 'pending'
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.FEES, JSON.stringify(fees));
  }

  private initializeAnnouncements(): void {
    const announcements = [
      {
        id: '1',
        title: 'Winter Break Announcement',
        content: 'School will remain closed from December 20 to January 5 for winter break.',
        date: new Date('2024-12-15'),
        postedBy: '1',
        targetAudience: 'all'
      },
      {
        id: '2',
        title: 'Annual Sports Day',
        content: 'Annual Sports Day will be held on January 20, 2025. All students are requested to participate.',
        date: new Date('2024-12-10'),
        postedBy: '1',
        targetAudience: 'all'
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
  }

  private initializeUsers(): void {
    const users = [
      {
        id: 'admin1',
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        firstName: 'Admin',
        lastName: 'User'
      },
      {
        id: 'teacher1',
        username: 'teacher',
        password: 'teacher123',
        role: 'teacher',
        firstName: 'Robert',
        lastName: 'Johnson'
      },
      {
        id: 'student1',
        username: 'student',
        password: 'student123',
        role: 'student',
        firstName: 'John',
        lastName: 'Doe'
      }
    ];
    localStorage.setItem(this.STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  // Students CRUD
  getStudents(): Student[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.STUDENTS);
    return data ? JSON.parse(data) : [];
  }

  getStudentById(id: string): Student | undefined {
    const students = this.getStudents();
    return students.find(student => student.id === id);
  }

  addStudent(student: StudentCreate): Student {
    const students = this.getStudents();
    const newStudent: Student = {
      ...student,
      id: Date.now().toString(),
      rollNumber: (students.length + 101).toString(),
      admissionDate: new Date(),
      status: 'active'
    };
    students.push(newStudent);
    localStorage.setItem(this.STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    return newStudent;
  }

  updateStudent(id: string, student: Partial<Student>): Student | undefined {
    const students = this.getStudents();
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
      students[index] = { ...students[index], ...student };
      localStorage.setItem(this.STORAGE_KEYS.STUDENTS, JSON.stringify(students));
      return students[index];
    }
    return undefined;
  }

  deleteStudent(id: string): boolean {
    const students = this.getStudents();
    const filteredStudents = students.filter(s => s.id !== id);
    if (filteredStudents.length < students.length) {
      localStorage.setItem(this.STORAGE_KEYS.STUDENTS, JSON.stringify(filteredStudents));
      return true;
    }
    return false;
  }

  // Teachers CRUD
  getTeachers(): Teacher[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.TEACHERS);
    return data ? JSON.parse(data) : [];
  }

  getTeacherById(id: string): Teacher | undefined {
    const teachers = this.getTeachers();
    return teachers.find(teacher => teacher.id === id);
  }

  addTeacher(teacher: TeacherCreate): Teacher {
    const teachers = this.getTeachers();
    const newTeacher: Teacher = {
      ...teacher,
      id: Date.now().toString(),
      joiningDate: new Date(),
      status: 'active'
    };
    teachers.push(newTeacher);
    localStorage.setItem(this.STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
    return newTeacher;
  }

  updateTeacher(id: string, teacher: Partial<Teacher>): Teacher | undefined {
    const teachers = this.getTeachers();
    const index = teachers.findIndex(t => t.id === id);
    if (index !== -1) {
      teachers[index] = { ...teachers[index], ...teacher };
      localStorage.setItem(this.STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
      return teachers[index];
    }
    return undefined;
  }

  deleteTeacher(id: string): boolean {
    const teachers = this.getTeachers();
    const filteredTeachers = teachers.filter(t => t.id !== id);
    if (filteredTeachers.length < teachers.length) {
      localStorage.setItem(this.STORAGE_KEYS.TEACHERS, JSON.stringify(filteredTeachers));
      return true;
    }
    return false;
  }

  // Classes CRUD
  getClasses(): Class[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.CLASSES);
    return data ? JSON.parse(data) : [];
  }

  getClassById(id: string): Class | undefined {
    const classes = this.getClasses();
    return classes.find(cls => cls.id === id);
  }

  // Attendance
  getAttendance(filters?: { studentId?: string; classId?: string; sectionId?: string; date?: Date }): Attendance[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.ATTENDANCE);
    let attendance = data ? JSON.parse(data) : [];

    if (filters) {
      if (filters.studentId) {
        attendance = attendance.filter((a: Attendance) => a.studentId === filters.studentId);
      }
      if (filters.classId) {
        attendance = attendance.filter((a: Attendance) => a.classId === filters.classId);
      }
      if (filters.sectionId) {
        attendance = attendance.filter((a: Attendance) => a.sectionId === filters.sectionId);
      }
      if (filters.date) {
        attendance = attendance.filter((a: Attendance) => 
          new Date(a.date).toDateString() === filters.date?.toDateString());
      }
    }

    return attendance;
  }

  markAttendance(attendance: Omit<Attendance, 'id'>): Attendance {
    const attendanceRecords = this.getAttendance();
    const newAttendance: Attendance = {
      ...attendance,
      id: Date.now().toString()
    };
    attendanceRecords.push(newAttendance);
    localStorage.setItem(this.STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendanceRecords));
    return newAttendance;
  }

  // Exam Results
  getExamResults(studentId?: string): ExamResult[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.RESULTS);
    let results = data ? JSON.parse(data) : [];

    if (studentId) {
      results = results.filter((r: ExamResult) => r.studentId === studentId);
    }

    return results;
  }

  addExamResult(result: Omit<ExamResult, 'id'>): ExamResult {
    const results = this.getExamResults();
    const newResult: ExamResult = {
      ...result,
      id: Date.now().toString()
    };
    results.push(newResult);
    localStorage.setItem(this.STORAGE_KEYS.RESULTS, JSON.stringify(results));
    return newResult;
  }

  // Fees
  getFees(studentId?: string): Fee[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.FEES);
    let fees = data ? JSON.parse(data) : [];

    if (studentId) {
      fees = fees.filter((f: Fee) => f.studentId === studentId);
    }

    return fees;
  }

  updateFeeStatus(id: string, status: 'paid' | 'pending' | 'overdue', paymentDetails?: any): Fee | undefined {
    const fees = this.getFees();
    const index = fees.findIndex(f => f.id === id);
    if (index !== -1) {
      fees[index] = {
        ...fees[index],
        status,
        paidDate: status === 'paid' ? new Date() : undefined,
        ...paymentDetails
      };
      localStorage.setItem(this.STORAGE_KEYS.FEES, JSON.stringify(fees));
      return fees[index];
    }
    return undefined;
  }

  // Announcements
  getAnnouncements(): any[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.ANNOUNCEMENTS);
    return data ? JSON.parse(data) : [];
  }

  addAnnouncement(announcement: any): any {
    const announcements = this.getAnnouncements();
    const newAnnouncement = {
      ...announcement,
      id: Date.now().toString(),
      date: new Date()
    };
    announcements.push(newAnnouncement);
    localStorage.setItem(this.STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
    return newAnnouncement;
  }

  // Authentication
  authenticateUser(username: string, password: string): any {
    const users = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.USERS) || '[]');
    return users.find((user: any) => 
      user.username === username && user.password === password);
  }

  getCurrentUser(): any {
    const userData = sessionStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
  }

  setCurrentUser(user: any): void {
    sessionStorage.setItem('currentUser', JSON.stringify(user));
  }

  logout(): void {
    sessionStorage.removeItem('currentUser');
  }
}