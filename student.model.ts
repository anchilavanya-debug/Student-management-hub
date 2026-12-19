export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  year: string;
  attendance: number;
  marks: number;
  status: 'Active' | 'At risk';
  avatarColor: string;
}

export type StudentDraft = Omit<Student, 'id' | 'attendance' | 'status'>;
