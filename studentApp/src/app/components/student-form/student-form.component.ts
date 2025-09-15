import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  id?: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      english: [, [Validators.required, Validators.min(0), Validators.max(100)]],
      tamil: [, [Validators.required, Validators.min(0), Validators.max(100)]],
      maths: [, [Validators.required, Validators.min(0), Validators.max(100)]],
      science: [, [Validators.required, Validators.min(0), Validators.max(100)]],
      social: [, [Validators.required, Validators.min(0), Validators.max(100)]],
      totalMarks: [, [Validators.required, Validators.min(0), Validators.max(500)]],
      address: ['', Validators.required]
    });

    this.form.valueChanges.subscribe(values => {
      const total =
        (Number(values.english) || 0) +
        (Number(values.tamil) || 0) +
        (Number(values.maths) || 0) +
        (Number(values.science) || 0) +
        (Number(values.social) || 0);

      this.form.get('totalMarks')?.setValue(total, { emitEvent: false }); 
    });
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = +idParam;
      this.loading = true;
      
      this.studentService.getStudent(this.id).subscribe({
        next: s => { this.form.patchValue(s); this.loading = false; },
        error: () => { alert('Student not found'); this.loading = false; this.router.navigate(['/']); }
      });
    }
  }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const payload = { ...this.form.value, id: this.id };
    const obs = this.isEdit ? this.studentService.updateStudent(payload) : this.studentService.addStudent(payload);
    obs.subscribe({
      next: () => this.router.navigate(['/']),
      error: () => { alert('Save failed'); this.loading = false; }
    });
  }

  clear(){
    this.form.reset();
  }
}
