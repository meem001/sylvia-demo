import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GradePayrollConfigForm } from './grade-payroll-config-form';

describe('GradePayrollConfigForm', () => {
  let component: GradePayrollConfigForm;
  let fixture: ComponentFixture<GradePayrollConfigForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradePayrollConfigForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GradePayrollConfigForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
