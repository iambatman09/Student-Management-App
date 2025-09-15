import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  filtered: Student[] = [];

  loading = false;
  error = '';
  searchText: string = '';
  searchForm: FormGroup;
  advanceSearchForm: FormGroup;
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;

  advanceSearchMode: boolean = false;
  advanceSearchButton: boolean = true;

  constructor(private studentService: StudentService, private router: Router, private fb: FormBuilder) {

    this.searchForm = this.fb.group({
      search: ['', Validators.required]
    });

    this.advanceSearchForm = this.fb.group({
      name: ['',],
      englishFrom: ['', [Validators.min(0), Validators.max(100)]],
      englishTo: ['', [Validators.min(0), Validators.max(100)]],
      tamilFrom: ['', [Validators.min(0), Validators.max(100)]],
      tamilTo: ['', [Validators.min(0), Validators.max(100)]],
      mathsFrom: ['', [Validators.min(0), Validators.max(100)]],
      mathsTo: ['', [Validators.min(0), Validators.max(100)]],
      scienceFrom: ['', [Validators.min(0), Validators.max(100)]],
      scienceTo: ['', [Validators.min(0), Validators.max(100)]],
      socialFrom: ['', [Validators.min(0), Validators.max(100)]],
      socialTo: ['', [Validators.min(0), Validators.max(100)]],
      totalMarksFrom: ['', [Validators.min(0), Validators.max(500)]],
      totalMarksTo: ['', [Validators.min(0), Validators.max(500)]],
      address: ['',],
    });

    this.searchForm.get('search')?.valueChanges.subscribe(value => {
      this.searchText = value;
      this.simpleSearchFilter(value);
      this.currentPage = 1;
      this.updatePagination();
    });
  }

  ngOnInit() {
    this.StudentList();
  }

  StudentList() {
    this.loading = true;
    this.studentService.getStudents().subscribe({
      next: data => {
        this.students = data;
        this.filtered = data;

        this.loading = false;
        this.updatePagination();
      },
      error: err => {
        this.error = err.message || err;
        this.loading = false;
      }
    });
  }

  simpleSearchFilter(query: string) {
    if (!query) {
      this.filtered = this.students;
      return;
    }
    const lower = query.toLowerCase();
    this.filtered = this.students.filter(s => s.name.toLowerCase().includes(lower));
  }

  AdvanceSearchButton() {
    this.advanceSearchMode = true;
    this.advanceSearchButton = false;
  }

  AdvanceSearch() {
    debugger;
    if (this.advanceSearchForm.invalid) {
      this.advanceSearchForm.markAllAsTouched();
      return;
    }

    const value = this.advanceSearchForm.value;
    this.filtered = this.students.filter(s =>
      (!value.englishFrom || s.english >= value.englishFrom) &&
      (!value.englishTo || s.english <= value.englishTo) &&
      (!value.tamilFrom || s.tamil >= value.tamilFrom) &&
      (!value.tamilTo || s.tamil <= value.tamilTo) &&
      (!value.mathsFrom || s.maths >= value.mathsFrom) &&
      (!value.mathsTo || s.maths <= value.mathsTo) &&
      (!value.scienceFrom || s.science >= value.scienceFrom) &&
      (!value.scienceTo || s.science <= value.scienceTo) &&
      (!value.socialFrom || s.social >= value.socialFrom) &&
      (!value.socialTo || s.social <= value.socialTo) &&
      (!value.totalMarksFrom || s.totalMarks >= value.totalMarksFrom) &&
      (!value.totalMarksTo || s.totalMarks <= value.totalMarksTo)
    );

    this.currentPage = 1;
    this.updatePagination();
  }



  add(id?: number) {
    this.router.navigate(['/add']);
  }

  edit(id?: number) {
    if (id) this.router.navigate(['/edit', id]);
  }

  view(id?: number) {
    if (id) this.router.navigate(['/details', id]);
  }

  clear() {
    this.advanceSearchForm.reset();
    this.filtered = this.students;
    this.currentPage = 1;
    this.updatePagination();
  }

  close() {
    this.advanceSearchMode = false;
    this.advanceSearchButton = true;
  }

  delete(id?: number) {
    if (!id) {
      return;
    }
    if (!confirm('Delete student?')) {
      return;
    }
    this.studentService.deleteStudent(id).subscribe({
      next: () => this.StudentList(),
      error: () => alert('Delete failed')
    });
  }

  filteredStudents(): Student[] {
    let filtered = this.filtered;
    if (this.searchText) {
      filtered = this.filtered.filter(s =>
        s.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return filtered.slice(startIndex, startIndex + this.pageSize);
  }

  updatePagination() {
    const filtered = this.searchText
      ? this.filtered.filter(s => s.name.toLowerCase().includes(this.searchText.toLowerCase()))
      : this.filtered;
    this.totalPages = Math.ceil(filtered.length / this.pageSize) || 1;
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  onPageSizeChange(size: number) {
    this.pageSize = size;
    this.currentPage = 1; // Reset to first page
    this.updatePagination();
  }

  getPages(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }
}