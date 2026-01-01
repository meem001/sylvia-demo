import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GradePayrollConfigList } from './grade-payroll-config-list';

describe('GradePayrollConfigList', () => {
  let component: GradePayrollConfigList;
  let fixture: ComponentFixture<GradePayrollConfigList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradePayrollConfigList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GradePayrollConfigList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
