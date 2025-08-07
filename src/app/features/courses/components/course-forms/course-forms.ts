import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseService } from '../../service/course';
import { Router } from '@angular/router';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './course-forms.html',
  styleUrl: './course-forms.css'
})
export class CourseForms {

  coursesForm = new FormGroup({
    id: new FormControl<number | null>(null),
    code: new FormControl<string>('', Validators.required),
    name: new FormControl<string>('',Validators.required),
    credits : new FormControl<number | null>(null, Validators.required),
    professor : new FormControl<string>('',Validators.required),
    description: new FormControl<string>('',Validators.required),
    imageUrl: new FormControl<string>('')
  });


  constructor(private service: CourseService, private router:Router){
  }
  onSave(){
    if(this.coursesForm.invalid){
      alert("Formulario invalido!");
      return;
    }
    const newCourse : Course = this.coursesForm.value as Course;
    this.service.addNewCourse(newCourse);
    this.goBack();
  }
  goBack(){
    this.router.navigate(['/courses']);
  }

}
