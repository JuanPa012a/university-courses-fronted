import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"",
        redirectTo: "courses",
        pathMatch: 'full'
    },
    {
        path:"courses",
        loadChildren: ()=> import('./features/courses/courses.route').then(r=>r.course_routes)
    }
];
