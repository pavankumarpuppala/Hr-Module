import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlySalarySlipComponent } from './monthly-salary-slip.component';

describe('MonthlySalarySlipComponent', () => {
  let component: MonthlySalarySlipComponent;
  let fixture: ComponentFixture<MonthlySalarySlipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlySalarySlipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlySalarySlipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
