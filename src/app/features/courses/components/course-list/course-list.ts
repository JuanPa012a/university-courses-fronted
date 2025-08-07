import { Component, signal, effect, OnInit } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseService } from '../../service/course';
import {FormsModule} from '@angular/forms'
import { CourseCard } from '../course-card/course-card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-course-list',
  imports: [FormsModule, CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList implements OnInit{

  allCourses = signal<Course[]>([]);
  courses = signal<Course[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | undefined>(undefined);

  filterCourse = signal<string>('');

  constructor(private service: CourseService,
    private router : Router
  ){
    effect(() =>{
      if(!this.filterCourse()){
        this.courses.set(this.allCourses());
      }else{
        this.courses.set(this.allCourses()
      .filter((c)=>
        this.normalizeText(c.name.toLowerCase()).includes(this.normalizeText(this.filterCourse().toLowerCase()))))
      }
    })
  }

  // Método para normalizar texto removiendo acentos
  private normalizeText(text: string): string {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  ngOnInit(): void {
    this.loadCourses();
  }


  goCreateCourse(){
    this.router.navigateByUrl("/courses/new");
  }

  showCourse(id:number){
    this.router.navigate(['courses',id])
  }


  loadCourses():void{
  this.loading.set(true);
  this.error.set(undefined);
  this.service.getAllCourses().then(
    data=>{
      this.allCourses.set(data);
      this.courses.set(this.allCourses());
      this.loading.set(false);
    }
  ).catch(error => this.error.set(error))    
  }

}
