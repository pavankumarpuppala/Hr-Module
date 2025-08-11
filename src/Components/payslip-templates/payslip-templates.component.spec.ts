import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayslipTemplatesComponent } from './payslip-templates.component';

describe('PayslipTemplatesComponent', () => {
  let component: PayslipTemplatesComponent;
  let fixture: ComponentFixture<PayslipTemplatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayslipTemplatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayslipTemplatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
