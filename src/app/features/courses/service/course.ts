import { Injectable, signal } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

 private courses = signal<Course[]>([
    {
      id: 1,
      code: 'CS101',
      name: 'Introducción a la Programación',
      credits: 4,
      professor: 'Dr. Juan Pérez',
      description: 'Aprende los fundamentos de la programación usando Python.',
      imageUrl: 'https://placehold.co/200x120?text=CS101'
    },
    {
      id: 2,
      code: 'MATH201',
      name: 'Cálculo I',
      credits: 5,
      professor: 'Dra. Ana Gómez',
      description: 'Cálculo diferencial e integral de una variable.',
      imageUrl: 'https://placehold.co/200x120?text=MATH201'
    },
    {
      id: 3,
      code: 'PHY110',
      name: 'Física General',
      credits: 4,
      professor: 'Dr. Luis Martínez',
      description: 'Conceptos básicos de la física clásica.',
      imageUrl: 'https://placehold.co/200x120?text=PHY110'
    },
    {
      id: 4,
      code: 'ENG101',
      name: 'Inglés Básico',
      credits: 3,
      professor: 'Prof. María López',
      description: 'Curso introductorio de inglés para universitarios.',
      imageUrl: 'https://placehold.co/200x120?text=ENG101'
    },
    {
      id: 5,
      code: 'HIST210',
      name: 'Historia Universal',
      credits: 3,
      professor: 'Dr. Carlos Ruiz',
      description: 'Un recorrido por los principales hechos históricos.',
      imageUrl: 'https://placehold.co/200x120?text=HIST210'
    },
    {
      id: 6,
      code: 'BIO120',
      name: 'Biología General',
      credits: 4,
      professor: 'Dra. Laura Torres',
      description: 'Estudio de los seres vivos y su entorno.',
      imageUrl: 'https://placehold.co/200x120?text=BIO120'
    },
    {
      id: 7,
      code: 'CHEM101',
      name: 'Química Básica',
      credits: 4,
      professor: 'Dr. Pedro Sánchez',
      description: 'Introducción a la química general.',
      imageUrl: 'https://placehold.co/200x120?text=CHEM101'
    },
    {
      id: 8,
      code: 'ART100',
      name: 'Apreciación del Arte',
      credits: 2,
      professor: 'Prof. Sofía Herrera',
      description: 'Explora las principales manifestaciones artísticas.',
      imageUrl: 'https://placehold.co/200x120?text=ART100'
    },
    {
      id: 9,
      code: 'CS201',
      name: 'Estructuras de Datos',
      credits: 4,
      professor: 'Dr. Miguel Castro',
      description: 'Estudio de las estructuras de datos fundamentales.',
      imageUrl: 'https://placehold.co/200x120?text=CS201'
    },
    {
      id: 10,
      code: 'ECON101',
      name: 'Economía Básica',
      credits: 3,
      professor: 'Dra. Patricia Vega',
      description: 'Principios de economía y su aplicación.',
      imageUrl: 'https://placehold.co/200x120?text=ECON101'
    }
  ])


  getAllCourses(): Promise<Course[]>{
    return new Promise((resolve) =>{
      setTimeout(()=>{
        resolve(this.courses())
      },1500);
    }) 
    
  }

  getCourse(id:number): Promise<Course>{
    return new Promise((resolve, reject) =>{
      setTimeout(()=>{
        const course = this.courses().filter((c)=> c.id== id)
        if(course.length==0){
          reject("No existe ese curso");
        }else{
          resolve(course[0]);
        }
      }, 1000);
    })
  }

  addNewCourse(data:Course){
    
    const newId = Math.max(...this.courses().map(p => p.id))+1;
    const newCourse : Course = {... data, id:newId};
    
    this.courses.update(c => [...c, newCourse]);

  }
 
  

}
