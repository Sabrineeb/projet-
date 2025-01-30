import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanttlonComponent } from './panttlon.component';

describe('PanttlonComponent', () => {
  let component: PanttlonComponent;
  let fixture: ComponentFixture<PanttlonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanttlonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PanttlonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
