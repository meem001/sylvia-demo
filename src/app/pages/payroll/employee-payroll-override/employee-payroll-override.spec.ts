import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeePayrollOverride } from './employee-payroll-override';

describe('EmployeePayrollOverride', () => {
  let component: EmployeePayrollOverride;
  let fixture: ComponentFixture<EmployeePayrollOverride>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeePayrollOverride]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeePayrollOverride);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
