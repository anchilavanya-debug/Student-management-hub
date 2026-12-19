import { Injectable } from '@angular/core';
import { Student } from './student.model';

const INITIAL_STUDENTS: Student[] = [
  { id: 1001, name: 'Aarav Sharma', email: 'aarav.sharma@campus.edu', course: 'Computer Science', year: 'Year 3', attendance: 94, marks: 91, status: 'Active', avatarColor: '#e8eafe' },
  { id: 1002, name: 'Ananya Rao', email: 'ananya.rao@campus.edu', course: 'Data Science', year: 'Year 2', attendance: 88, marks: 86, status: 'Active', avatarColor: '#fce9df' },
  { id: 1003, name: 'Ishaan Patel', email: 'ishaan.patel@campus.edu', course: 'Information Technology', year: 'Year 4', attendance: 68, marks: 72, status: 'At risk', avatarColor: '#e0f3ec' },
  { id: 1004, name: 'Meera Nair', email: 'meera.nair@campus.edu', course: 'Computer Science', year: 'Year 1', attendance: 97, marks: 95, status: 'Active', avatarColor: '#f6e5f4' },
  { id: 1005, name: 'Kabir Reddy', email: 'kabir.reddy@campus.edu', course: 'Artificial Intelligence', year: 'Year 3', attendance: 82, marks: 78, status: 'Active', avatarColor: '#fff0d9' },
  { id: 1006, name: 'Diya Menon', email: 'diya.menon@campus.edu', course: 'Data Science', year: 'Year 2', attendance: 73, marks: 69, status: 'At risk', avatarColor: '#e5edff' }
];

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly storageKey = 'smart-student-hub-data';
  private students: Student[] = this.load();

  getAll(): Student[] { return [...this.students]; }

  add(student: Omit<Student, 'id' | 'status'>): void {
    this.students = [{ ...student, id: Math.max(1000, ...this.students.map(s => s.id)) + 1,
      status: student.attendance < 75 ? 'At risk' : 'Active' }, ...this.students];
    this.save();
  }

  update(updated: Student): void {
    this.students = this.students.map(s => s.id === updated.id
      ? { ...updated, status: updated.attendance < 75 ? 'At risk' : 'Active' } : s);
    this.save();
  }

  remove(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
    this.save();
  }

  updateAttendance(id: number, present: boolean): void {
    this.students = this.students.map(s => s.id === id
      ? { ...s, attendance: Math.min(100, Math.max(0, s.attendance + (present ? 1 : -1))),
          status: (s.attendance + (present ? 1 : -1)) < 75 ? 'At risk' : 'Active' } : s);
    this.save();
  }

  private load(): Student[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) as Student[] : INITIAL_STUDENTS;
    } catch { return INITIAL_STUDENTS; }
  }

  private save(): void { localStorage.setItem(this.storageKey, JSON.stringify(this.students)); }
}
