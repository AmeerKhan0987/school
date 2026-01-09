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