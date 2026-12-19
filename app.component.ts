import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student, StudentDraft } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private readonly service = inject(StudentService);
  students = signal<Student[]>(this.service.getAll());
  activeNav = signal('Overview');
  searchTerm = signal('');
  courseFilter = signal('All courses');
  showModal = signal(false);
  editingId = signal<number | null>(null);
  selectedStudent = signal<Student | null>(null);
  toast = signal('');
  form: StudentDraft = this.emptyForm();

  filteredStudents = computed(() => {
    const query = this.searchTerm().toLowerCase().trim();
    return this.students().filter(s =>
      (s.name.toLowerCase().includes(query) || s.email.toLowerCase().includes(query) || String(s.id).includes(query)) &&
      (this.courseFilter() === 'All courses' || s.course === this.courseFilter()));
  });
  averageAttendance = computed(() => this.students().length
    ? Math.round(this.students().reduce((sum, s) => sum + s.attendance, 0) / this.students().length) : 0);
  averageMarks = computed(() => this.students().length
    ? Math.round(this.students().reduce((sum, s) => sum + s.marks, 0) / this.students().length) : 0);
  atRiskCount = computed(() => this.students().filter(s => s.attendance < 75).length);
  courses = ['Computer Science', 'Data Science', 'Information Technology', 'Artificial Intelligence'];

  private emptyForm(): StudentDraft {
    return { name: '', email: '', course: 'Computer Science', year: 'Year 1', marks: 80, avatarColor: '#e8eafe' };
  }

  navigate(name: string): void { this.activeNav.set(name); this.selectedStudent.set(null); }
  openAdd(): void { this.form = this.emptyForm(); this.editingId.set(null); this.showModal.set(true); }
  openEdit(student: Student): void {
    this.form = { name: student.name, email: student.email, course: student.course,
      year: student.year, marks: student.marks, avatarColor: student.avatarColor };
    this.editingId.set(student.id); this.showModal.set(true);
  }
  closeModal(): void { this.showModal.set(false); }
  saveStudent(): void {
    const name = this.form.name.trim(), email = this.form.email.trim();
    if (!name || !email || !email.includes('@')) return;
    if (this.editingId() !== null) {
      const old = this.students().find(s => s.id === this.editingId());
      if (old) this.service.update({ ...old, ...this.form, name, email, status: old.status });
      this.notify('Student details updated');
    } else {
      this.service.add({ ...this.form, name, email, attendance: 90 });
      this.notify('New student added successfully');
    }
    this.refresh(); this.closeModal();
  }
  deleteStudent(student: Student): void {
    if (confirm(`Delete ${student.name} from the student list?`)) {
      this.service.remove(student.id); this.refresh(); this.notify('Student removed');
    }
  }
  markAttendance(student: Student, present: boolean): void {
    this.service.updateAttendance(student.id, present); this.refresh();
    this.notify(present ? 'Attendance marked present' : 'Attendance marked absent');
  }
  viewStudent(student: Student): void { this.selectedStudent.set(student); this.activeNav.set('Students'); }
  grade(marks: number): string { return marks >= 90 ? 'A+' : marks >= 80 ? 'A' : marks >= 70 ? 'B' : marks >= 60 ? 'C' : 'Needs work'; }
  initials(name: string): string { return name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase(); }
  refresh(): void { this.students.set(this.service.getAll()); }
  notify(message: string): void { this.toast.set(message); setTimeout(() => this.toast.set(''), 2600); }
  exportCsv(): void {
    const rows = [['ID','Name','Email','Course','Year','Attendance','Marks','Status'],
      ...this.filteredStudents().map(s => [s.id,s.name,s.email,s.course,s.year,`${s.attendance}%`,s.marks,s.status])];
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a'); link.href = url; link.download = 'student-records.csv'; link.click(); URL.revokeObjectURL(url);
    this.notify('Student report exported');
  }
  resetDemo(): void {
    if (confirm('Restore the original demo student records?')) {
      localStorage.removeItem('smart-student-hub-data'); location.reload();
    }
  }
}
