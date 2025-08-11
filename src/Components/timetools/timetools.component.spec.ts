import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimetoolsComponent } from './timetools.component';

describe('TimetoolsComponent', () => {
  let component: TimetoolsComponent;
  let fixture: ComponentFixture<TimetoolsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimetoolsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimetoolsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
