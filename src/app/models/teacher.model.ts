export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  address: string;
  qualification: string;
  experience: number;
  joiningDate: Date;
  subjects: string[];
  classes: string[];
  status: 'active' | 'inactive';
  photo?: string;
}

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
}export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  address: string;
  qualification: string;
  experience: number;
  joiningDate: Date;
  subjects: string[];
  classes: string[];
  status: 'active' | 'inactive';
  photo?: string;
}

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