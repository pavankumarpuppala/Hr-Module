import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddupdateEmpsalaryComponent } from './addupdate-empsalary.component';

describe('AddupdateEmpsalaryComponent', () => {
  let component: AddupdateEmpsalaryComponent;
  let fixture: ComponentFixture<AddupdateEmpsalaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddupdateEmpsalaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddupdateEmpsalaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
