import { Routes } from '@angular/router';
export const course_routes: Routes = [
    {
        path: "",
        loadComponent: ()=> import('./components/course-list/course-list').then(c=>c.CourseList)
    },
    {
        path: "new",
        loadComponent: ()=> import('./components/course-forms/course-forms').then(c=>c.CourseForms)
    },
    {
        path:":courseId",
        loadComponent: ()=>import('./components/course-inscription/course-inscription').then(c=>c.CourseInscription)
    }
];