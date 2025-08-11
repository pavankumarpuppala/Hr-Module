import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpSalarySlipComponent } from './emp-salary-slip.component';

describe('EmpSalarySlipComponent', () => {
  let component: EmpSalarySlipComponent;
  let fixture: ComponentFixture<EmpSalarySlipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpSalarySlipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpSalarySlipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
