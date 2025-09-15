import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html'
})
export class StudentDetailsComponent implements OnInit {
  student: any = null;
  weather: any = null;
  loading = false;
  error = '';

  studentId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
    private router: Router
  ) { }

  ngOnInit() {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.LoadStudentDeatil();
  }

  LoadStudentDeatil() {
    if (!this.studentId) { this.error = 'Invalid id'; return; }
    this.loading = true;

    this.studentService.getStudent(this.studentId).subscribe({
      next: s => {
        this.student = s;

        this.studentService.getWeather(this.studentId).subscribe({
          next: res => {

            console.log('Weather data:', res);

            this.weather = res?.weather ?? res;
            this.loading = false;
          },
          error: () => { this.weather = null; this.loading = false; }
        });
      },
      error: () => { this.error = 'Student not found'; this.loading = false; }
    });
  }

  getWeatherIcons(desc: string, temp: number): { descIcon: string, tempIcon: string } {
    debugger;
    let descIcon = 'bi-question-circle';
    let tempIcon = '';

    if (desc) {
      const d = desc.toLowerCase();
      if (d.includes('cloud')) descIcon = 'bi-cloud';
      else if (d.includes('rain')) descIcon = 'bi-cloud-rain';
      else if (d.includes('mist') || d.includes('fog')) descIcon = 'bi-cloud-fog2';
      else if (d.includes('sun') || d.includes('clear')) descIcon = 'bi-sun';
      else if (d.includes('snow')) descIcon = 'bi-snow';
      else descIcon = 'bi-cloud-sun';
    }

    if (temp !== null && temp !== undefined) {
      if (temp > 30) {
        tempIcon = 'bi-brightness-high';
      }
      else if (temp < 10) {
        tempIcon = 'bi-thermometer-snow';
      }
    }

    return { descIcon, tempIcon };
  }

}
