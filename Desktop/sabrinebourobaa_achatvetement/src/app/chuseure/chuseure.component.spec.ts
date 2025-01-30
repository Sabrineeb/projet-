import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChuseureComponent } from './chuseure.component';

describe('ChuseureComponent', () => {
  let component: ChuseureComponent;
  let fixture: ComponentFixture<ChuseureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChuseureComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChuseureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
