import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShritComponent } from './shrit.component';

describe('ShritComponent', () => {
  let component: ShritComponent;
  let fixture: ComponentFixture<ShritComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShritComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShritComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
