import { Component, effect, input, signal } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseService } from '../../service/course';
import { Router } from '@angular/router';

@Component({
  selector: 'app-course-inscription',
  imports: [],
  templateUrl: './course-inscription.html',
  styleUrl: './course-inscription.css'
})
export class CourseInscription {

  courseId = input<string | undefined>();
  loading = signal<boolean>(true);
  error = signal<string | undefined>(undefined);
  courseInscription = signal<Course | undefined>(undefined);

  constructor(private courseService: CourseService, private router: Router){
    effect(()=>{
      if(this.courseId()){
        const id = this.courseId();
        if(id){
          const idNum = parseInt(id);
          if(!isNaN(idNum)){
            this.getCourseInscription(idNum);
          }else{
            this.error.set('ID del curso invalida');
            this.loading.set(false);
          }
        } else{
          this.error.set('ID del curso no fue dada');
          this.loading.set(false);
        }
      }
    });
  }

  private getCourseInscription(id:number){
    this.error.set(undefined);
    this.loading.set(true);
    this.courseInscription.set(undefined);
    this.courseService.getCourse(id)
    .then((c) =>{
        this.courseInscription.set(c);
        this.loading.set(false);
      })
      .catch((error)=> {
      this.error.set(error);
      this.loading.set(false);
    })
  }

   goBack(){
    this.router.navigate(['/courses']);
  }

  enrollment(){
    alert("Te has inscrito a " + JSON.stringify(this.courseInscription()));
    this.goBack();
  }
}
