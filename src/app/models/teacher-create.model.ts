export interface TeacherCreate {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  address: string;
  qualification: string;
  experience: number;
  subjects: string[];
  classes: string[];
}