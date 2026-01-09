export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  sectionId: string;
  date: Date;
  status: 'present' | 'absent' | 'late';
  notes?: string;
  markedBy: string;
}

export interface AttendanceReport {
  studentId: string;
  studentName: string;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  attendancePercentage: number;
}