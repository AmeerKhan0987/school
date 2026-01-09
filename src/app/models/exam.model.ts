export interface Exam {
  id: string;
  name: string;
  type: 'unit' | 'midterm' | 'final';
  classId: string;
  sectionId: string;
  subjectId: string;
  totalMarks: number;
  passingMarks: number;
  examDate: Date;
  duration: number;
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  marksObtained: number;
  grade: string;
  percentage: number;
  status: 'pass' | 'fail';
  remarks?: string;
}