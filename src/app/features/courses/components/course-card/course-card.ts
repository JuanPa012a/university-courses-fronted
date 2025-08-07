import { Component, input, output } from '@angular/core';
import { Course } from '../../models/course.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-course-card',
  imports: [],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css'
})
export class CourseCard {
  info = input.required<Course>();
  detail = output<number>();

  onClickDetails(){
    this.detail.emit(this.info().id);
  }
}
