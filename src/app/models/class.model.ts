export interface Class {
  id: string;
  name: string;
  code: string;
  description: string;
  capacity: number;
  teacherId: string;
  sections: Section[];
}

export interface Section {
  id: string;
  name: string;
  classId: string;
  capacity: number;
  teacherId: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
  classId: string;
  teacherId: string;
}