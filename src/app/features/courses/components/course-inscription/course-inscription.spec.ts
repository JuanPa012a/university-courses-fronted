import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseInscription } from './course-inscription';

describe('CourseInscription', () => {
  let component: CourseInscription;
  let fixture: ComponentFixture<CourseInscription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseInscription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseInscription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
