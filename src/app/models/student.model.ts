export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  address: string;
  classId: string;
  sectionId: string;
  rollNumber: string;
  admissionDate: Date;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  status: 'active' | 'inactive';
  photo?: string;
}

export interface StudentCreate {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  address: string;
  classId: string;
  sectionId: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
}