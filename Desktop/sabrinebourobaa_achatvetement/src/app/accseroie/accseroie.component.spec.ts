import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccseroieComponent } from './accseroie.component';

describe('AccseroieComponent', () => {
  let component: AccseroieComponent;
  let fixture: ComponentFixture<AccseroieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccseroieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccseroieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
